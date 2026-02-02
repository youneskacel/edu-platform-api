import { Injectable } from "@nestjs/common";

import { SchoolClassStudentsManagerService } from "../../../managers/school-class-students-manager/school-class-students-manager.service";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { AddStudentToClassDto } from "./dtos/add-student-to-class.dto";
import { RemoveStudentFromClassDto } from "./dtos/remove-student-from-class.dto";
import { MigrateGoogleClassesStudentsDto } from "./dtos/migrate-google-classes-students.dto";
import { classroom_v1 } from "googleapis";
import { GetGoogleClassesListDto } from "./dtos/get-google-classes-list.dto";
import { PageOptionsDto } from "../../../utils/dtos/page-option.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { Student } from "../../../tenanted/student/student.entity";
import { ApproveStudentPendingDTO } from "./dtos/approve-student-pending.dto";

@Injectable()
export class SchoolClassStudentManagerApiService {
  constructor(private schoolClassStudentService: SchoolClassStudentsManagerService) {}

  async approveStudentPending(class_id: string, dto: ApproveStudentPendingDTO): Promise<MessageDto> {
    return this.schoolClassStudentService.approveStudentPending(class_id, dto);
  }

  async getStudentPending(class_id: string, dto: PageOptionsDto): Promise<PageDto<Student>> {
    return this.schoolClassStudentService.getStudentPending(class_id, dto);
  }

  async getGoogleClassesList(class_id: string, dto: GetGoogleClassesListDto): Promise<classroom_v1.Schema$Course[]> {
    return this.schoolClassStudentService.getGoogleClassesList(class_id, dto);
  }

  async migrateGoogleClassesStudents(
    class_id: string,
    school_id: string,
    tenant: string,
    dto: MigrateGoogleClassesStudentsDto
  ): Promise<MessageDto> {
    await this.schoolClassStudentService.migrateGoogleClassesStudents(class_id, school_id, tenant, dto);
    return new MessageDto("student's migrated");
  }

  async addStudentToClass(class_id: string, dto: AddStudentToClassDto): Promise<MessageDto> {
    await this.schoolClassStudentService.addStudentToClass(class_id, dto);
    return new MessageDto("student joined to class");
  }

  async removeStudentFromClass(class_id: string, dto: RemoveStudentFromClassDto): Promise<MessageDto> {
    await this.schoolClassStudentService.removeStudentFromClass(class_id, dto);
    return new MessageDto("student removed from class");
  }
}
