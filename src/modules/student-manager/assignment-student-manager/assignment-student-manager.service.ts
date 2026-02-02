import { BadRequestException, ForbiddenException, Injectable } from "@nestjs/common";

import { MyAssignmentsSearchOptions } from "../../apis/student-api/student-assignments-api/dtos/my-assignment-search-options.dto";
import { Assigment } from "../../tenanted/assigment/assigment.entity";
import { AssigmentService } from "../../tenanted/assigment/assigment.service";
import { PageDto } from "../../utils/dtos/page.dto";

import { StudentClassesManagerService } from "../classes-student-manager/classes-student-manager.service";
import { UserService } from "../../tenanted/user/user.service";
import { Role } from "../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../utils/dtos/message.dto";
import { StudentService } from "../../tenanted/student/student.service";

@Injectable()
export class StudentAssignmentManagerService {
  constructor(
    private userService: UserService,
    private studentService: StudentService,
    private assignmentService: AssigmentService,
    private classManagerService: StudentClassesManagerService
  ) {}

  async pingAssignment(student_id: string, assignment_id: string): Promise<MessageDto> {
    const student = await this.studentService.findOne({
      where: { id: student_id },
      relations: {
        pined_assignment: true,
      },
    });
    const assignment = await this.assignmentService.findOne({ where: { id: assignment_id } });
    student.assigments.push(assignment);
    await this.studentService.repository.save(student);

    return new MessageDto("pined");
  }

  async unpingAssignment(student_id: string, assignment_id: string): Promise<MessageDto> {
    const student = await this.studentService.findOne({
      where: { id: student_id },
      relations: {
        pined_assignment: true,
      },
    });

    student.assigments = student.assigments.filter((a) => a.id !== assignment_id);
    await this.studentService.repository.save(student);
    return new MessageDto("unpined");
  }

  async checkClassPermission(student_id: string, assignment_id: string): Promise<boolean> {
    return this.assignmentService.checkStudentAccess(student_id, assignment_id);
  }

  async getAssignments(student_id: string, dto: MyAssignmentsSearchOptions): Promise<PageDto<Assigment>> {
    const user = await this.userService.findOne({ where: { student_profile: { id: student_id } } });
    const permission = await this.classManagerService.checkClassPermission(student_id, dto.class_id);

    if (!permission && user.role === Role.Student) {
      throw new ForbiddenException("you don't have access to class");
    }

    return this.assignmentService.getByClass(student_id, dto);
  }

  async getAssignment(student_id: string, assignment_id: string): Promise<Assigment> {
    const permission = await this.checkClassPermission(student_id, assignment_id);
    if (!permission) throw new ForbiddenException("studen not member of class");
    return this.assignmentService.findOne({
      where: { id: assignment_id },
      relations: {
        course: true,
        skill_tags: true,
      },
    });
  }
}
