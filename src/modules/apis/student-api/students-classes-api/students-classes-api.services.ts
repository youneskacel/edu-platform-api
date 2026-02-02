import { Injectable } from "@nestjs/common";

import { StudentClassesManagerService } from "../../../student-manager/classes-student-manager/classes-student-manager.service";
import { Class } from "../../../tenanted/class/class.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { CreateClassDto } from "../../admin-api/school-api/dtos/create-class.dto";
import { MyClassesSearchOptions } from "./dtos/my-class-search-options.dto";
import { StudentJoinClassDto } from "../../admin-api/school-api/dtos/join-class.dto";

@Injectable()
export class StudentClassesApiService {
  constructor(private studentClassesManagerService: StudentClassesManagerService) {}

  async joinClass(studentID: string, dto: StudentJoinClassDto): Promise<{ status: string; tribe: Class }> {
    return this.studentClassesManagerService.joinClass(studentID, dto);
  }

  async getClasses(student_id: string, dto: MyClassesSearchOptions): Promise<PageDto<Class>> {
    return this.studentClassesManagerService.getClasses(student_id, dto);
  }

  async getClass(student_id: string, class_id: string): Promise<Class> {
    return this.studentClassesManagerService.getClass(student_id, class_id);
  }
}
