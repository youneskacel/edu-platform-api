import { Injectable } from "@nestjs/common";

import { StudentManagerService } from "../../../managers/student-manager/student-manager.service";
import { Student } from "../../../tenanted/student/student.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { MyClassmateSearchOptions } from "./dtos/my-courses-search-options.dto";

@Injectable()
export class StudentClassmateApiService {
  constructor(private studentManagerService: StudentManagerService) {}

  async getClassmates(student_id: string, dto: MyClassmateSearchOptions): Promise<PageDto<Student>> {
    return this.studentManagerService.getClassmates(student_id, dto);
  }

  async getClassmate(id: string): Promise<Student> {
    return this.studentManagerService.getStudent(id);
  }
}
