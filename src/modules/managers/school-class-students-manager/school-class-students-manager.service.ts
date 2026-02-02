import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";

import { AddStudentToClassDto } from "../../apis/manager-api/school-class-student-manager-api/dtos/add-student-to-class.dto";
import { RemoveStudentFromClassDto } from "../../apis/manager-api/school-class-student-manager-api/dtos/remove-student-from-class.dto";
import { ClassService } from "../../tenanted/class/class.service";
import { SchoolStudentsManagerService } from "../school-students-manager/school-students-manager.service";
import { MigrateGoogleClassesStudentsDto } from "../../apis/manager-api/school-class-student-manager-api/dtos/migrate-google-classes-students.dto";
import { GoogleClassesService } from "../../../providers/google-classes/google-classes.service";
import { GetGoogleClassesListDto } from "../../apis/manager-api/school-class-student-manager-api/dtos/get-google-classes-list.dto";
import { classroom_v1 } from "googleapis";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { PageDto } from "../../utils/dtos/page.dto";
import { StudentService } from "../../tenanted/student/student.service";
import { Student } from "../../tenanted/student/student.entity";
import { ApproveStudentPendingDTO } from "../../apis/manager-api/school-class-student-manager-api/dtos/approve-student-pending.dto";
import { MessageDto } from "../../utils/dtos/message.dto";
import { ClassStudentPendingService } from "../../tenanted/class-student-pending/class-student-pending.service";

@Injectable()
export class SchoolClassStudentsManagerService {
  constructor(
    private classService: ClassService,
    private studentService: StudentService,
    private classStudentPendingService: ClassStudentPendingService,
    private studentServiceManager: SchoolStudentsManagerService,
    private googleClassesService: GoogleClassesService
  ) {}

  async getStudentPending(class_id: string, dto: PageOptionsDto): Promise<PageDto<Student>> {
    return this.studentService.getPending(class_id, dto);
  }

  async approveStudentPending(class_id: string, dto: ApproveStudentPendingDTO): Promise<MessageDto> {
    const pending = await this.classStudentPendingService.findOne({
      where: {
        class: { id: class_id },
        student: { id: dto.student_id },
      },
      relations: { student: true, class: true },
    });

    if (!pending) {
      throw new BadRequestException("user not invited");
    }

    await this.addStudentToClass(pending.class.id, { student_id: pending.student.id });

    await this.classStudentPendingService.remove(pending.id);

    return new MessageDto("student added to class");
  }

  async addStudentToClass(class_id: string, dto: AddStudentToClassDto): Promise<void> {
    const schoolClass = await this.classService.findOne({
      where: { id: class_id },
      relations: { students: true },
    });
    if (!schoolClass) throw new NotFoundException(`class doesn't exist`);
    const student = await this.studentServiceManager.getStudent(dto.student_id);
    schoolClass.students.push(student);
    await this.classService.repository.save(schoolClass);
  }

  async removeStudentFromClass(class_id: string, dto: RemoveStudentFromClassDto): Promise<void> {
    const schoolClass = await this.classService.findOne({
      where: { id: class_id },
      relations: { students: true },
    });
    if (!schoolClass) throw new NotFoundException(`class doesn't exist`);
    schoolClass.students = schoolClass.students.filter((s) => s.id !== dto.student_id);
    await this.classService.repository.save(schoolClass);
  }

  async getGoogleClassesList(class_id: string, dto: GetGoogleClassesListDto): Promise<classroom_v1.Schema$Course[]> {
    const schoolClass = await this.classService.findOne({
      where: { id: class_id },
      relations: { students: true },
    });
    if (!schoolClass) throw new NotFoundException(`class doesn't exist`);
    return this.googleClassesService.listCourses(dto.access_token);
  }

  async migrateGoogleClassesStudents(
    class_id: string,
    school_id: string,
    tenant: string,
    dto: MigrateGoogleClassesStudentsDto
  ): Promise<void> {
    const schoolClass = await this.classService.findOne({
      where: { id: class_id },
      relations: { students: true },
    });

    if (!schoolClass) throw new NotFoundException(`class doesn't exist`);

    const google_students = await this.googleClassesService.listStudent(dto.access_token, dto.google_class_id);

    const students = await this.studentServiceManager.createStudentsFromGoogleClaseesList(
      school_id,
      google_students,
      tenant
    );

    schoolClass.students = [...schoolClass.students, ...students];

    await this.classService.repository.save(schoolClass);
  }
}
