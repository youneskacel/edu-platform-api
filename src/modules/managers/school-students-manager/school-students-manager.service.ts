import _ = require("lodash");
import { EventEmitter2 } from "@nestjs/event-emitter";
import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { CreateStudentDto } from "../../apis/manager-api/school-student-manager-api/dtos/create-student.dto";
import { InviteStudentDto } from "../../apis/manager-api/school-student-manager-api/dtos/invite-student.dto";
import { ApplicationEventEnum as Event } from "../../managers/users-manager/enums/application-event ";
import { SchoolSearchOptions } from "../../apis/manager-api/school-student-manager-api/dtos/school-search-options.dto";
import { UpdateStudentDto } from "../../apis/manager-api/school-student-manager-api/dtos/update-student.dto";
import { AuthPasswordsService } from "../../auth/auth-password.service";
import { ConfigurationService } from "../../configurations/configuration.service";
import { SchoolService } from "../../tenanted/school/school.service";
import { Student } from "../../tenanted/student/student.entity";
import { StudentService } from "../../tenanted/student/student.service";
import { StudentInvitationService } from "../../tenanted/student-invitation/student-invitation.service";
import { PageDto } from "../../utils/dtos/page.dto";
import { StudentManagerService } from "../student-manager/student-manager.service";
import { ApplicationEventEnum } from "../users-manager/enums/application-event ";
import { UserService } from "../../tenanted/user/user.service";

import { Role } from "../../tenanted/user/enums/role.enum";
import { classroom_v1 } from "googleapis";
import { User } from "../../tenanted/user/user.entity";
import { UsersManagerService } from "../users-manager/users-managers.service";
import { InvitationsManagerService } from "../invitations-manager/invitations-manager.service";
import { ClassService } from "../../tenanted/class/class.service";
import { String } from "aws-sdk/clients/appstream";

@Injectable()
export class SchoolStudentsManagerService {
  constructor(
    private userService: UserService,
    private eventEmiter: EventEmitter2,
    private classService: ClassService,
    private schoolService: SchoolService,
    private studentService: StudentService,
    private configService: ConfigurationService,
    private userManagerService: UsersManagerService,
    private authPasswordService: AuthPasswordsService,
    private studentManagerService: StudentManagerService,
    private inviteManagerService: InvitationsManagerService
  ) {}

  getInvitationExpiredDate(): string {
    return new Date(Date.now() + +this.configService.get("INVITE_STUDENT_TTL") * 1000).toISOString();
  }

  async inviteStudent(school_id: string, { class_id, ...dto }: InviteStudentDto, tenant: string): Promise<void> {
    const school = await this.schoolService.findOne({ where: { id: school_id } });

    if (!school) {
      throw new NotFoundException("school doesn't exist");
    }

    const schoolClass = class_id
      ? await this.classService.findOne({ where: { id: class_id }, relations: { students: true } })
      : null;

    const existedUser = await this.userService.findOne({
      where: { email: dto.email },
      relations: { student_profile: true },
    });

    if (existedUser) {
      await this.studentService.update(existedUser.student_profile.id, { school });
    }

    const user = await this.userManagerService.createUserWithoutPassword({
      ...dto,
      role: Role.Student,
      first_name: dto.email,
      last_name: "",
      verified: true,
      active: true,
    });

    if (schoolClass) {
      schoolClass?.students.push(existedUser?.student_profile || user?.student_profile);
      await this.classService.repository.save(schoolClass);
    }
    const invite = await this.inviteManagerService.createInvitation(user);

    this.eventEmiter.emit(Event.INVITE_USER, user.email, invite.id, tenant);
  }

  async getStudent(id: string): Promise<Student> {
    const student = await this.studentService.findOne({ where: { id }, relations: { socials: true, account: true } });
    if (!student) throw new NotFoundException(`user doesn't exist`);
    return student;
  }

  async getStudentsBySchool(school_id: string, dto: SchoolSearchOptions): Promise<PageDto<Student>> {
    return this.studentService.getBySchool(school_id, dto);
  }

  async createStudent(
    school_id: string,
    { password: unprotectedPassword, ...dto }: CreateStudentDto
  ): Promise<Student> {
    const school = await this.schoolService.findOne({
      where: { id: school_id },
      relations: { students: true },
    });

    if (!school) throw new NotFoundException(`school doesn't exist`);

    const userExist = await this.userService.findOne({ where: { email: dto.email } });
    const password = await this.authPasswordService.getHashedPassword(unprotectedPassword);

    if (userExist) throw new ConflictException("user alredy exist");

    const student_profile = await this.studentService.create(_.omit(dto, ["password", "email"]));

    const user = await this.userService.create({
      ..._.pick(dto, ["email", "first_name", "last_name"]),
      role: Role.Student,
      student_profile,
      password,
    });

    school.students.push(user.student_profile);
    await this.schoolService.repository.save(school);
    this.eventEmiter.emit(ApplicationEventEnum.INVITE_STUDENT, user.email, unprotectedPassword, school.name);
    return user.student_profile;
  }

  async createStudentsFromGoogleClaseesList(
    school_id: string,
    students: classroom_v1.Schema$Student[],
    tenant: string
  ): Promise<Student[]> {
    const newStudents: Student[] = [];
    const newUsers: User[] = [];
    const school = await this.schoolService.findOne({ where: { id: school_id }, relations: { students: true } });

    for (const student of students) {
      const existUser = await this.userService.findOne({
        where: { email: student.profile.emailAddress },
        relations: { student_profile: true },
      });

      if (existUser) {
        newUsers.push(existUser);
        newStudents.push(existUser.student_profile);
      } else {
        const newUser = await this.userManagerService.createUserWithoutPassword({
          email: student.profile.emailAddress,
          role: Role.Student,
          first_name: student.profile.name.givenName,
          last_name: student.profile.name.familyName,
          verified: true,
          active: true,
        });
        const invite = await this.inviteManagerService.createInvitation(newUser);
        this.eventEmiter.emit(Event.INVITE_USER, newUser.email, invite.id, tenant);

        newUsers.push(newUser);
        newStudents.push(newUser.student_profile);
      }
    }

    school.students = [...school.students, ...newStudents];
    await this.schoolService.repository.save(school);

    return newStudents;
  }

  async updateStudent(student_id: string, dto: UpdateStudentDto): Promise<void> {
    return this.studentManagerService.updateStudent(student_id, dto);
  }

  async deleteStudent(student_id: string): Promise<void> {
    const student = await this.studentManagerService.getStudent(student_id);
    this.eventEmiter.emit(ApplicationEventEnum.DELETE_STUDENT, student.account.email);
    await this.userService.remove(student.account.id);
  }
}
