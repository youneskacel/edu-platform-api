import { Injectable } from "@nestjs/common";

import { StudentAssignmentManagerService } from "../../../student-manager/assignment-student-manager/assignment-student-manager.service";
import { Assigment } from "../../../tenanted/assigment/assigment.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { MyAssignmentsSearchOptions } from "./dtos/my-assignment-search-options.dto";
import { MessageDto } from "../../../utils/dtos/message.dto";

@Injectable()
export class StudentAssignmentsApiService {
  constructor(private studentAssignmentsManagerService: StudentAssignmentManagerService) {}

  async unpingAssignment(student_id: string, assignment_id: string): Promise<MessageDto> {
    return this.studentAssignmentsManagerService.unpingAssignment(student_id, assignment_id);
  }
  async pingAssignment(student_id: string, assignment_id: string): Promise<MessageDto> {
    return this.studentAssignmentsManagerService.pingAssignment(student_id, assignment_id);
  }

  async getAssignments(student_id: string, dto: MyAssignmentsSearchOptions): Promise<PageDto<Assigment>> {
    return this.studentAssignmentsManagerService.getAssignments(student_id, dto);
  }

  async getAssignment(student_id: string, assignment_id: string): Promise<Assigment> {
    return this.studentAssignmentsManagerService.getAssignment(student_id, assignment_id);
  }
}
