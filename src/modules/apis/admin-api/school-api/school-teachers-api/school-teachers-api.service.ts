import { Injectable } from "@nestjs/common";

import { SchoolMangerService } from "../../../../managers/school-manager/school-manager.service";
import { User } from "../../../../tenanted/user/user.entity";
import { MessageDto } from "../../../../utils/dtos/message.dto";
import { PageDto } from "../../../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../../../utils/dtos/page-option.dto";
import { AddTeacherDto } from "../dtos/add-teacher.dto";
import { RemoveTeacherDto } from "../dtos/remove-teacher.dto";

@Injectable()
export class SchoolTeachersApiService {
  constructor(private schoolManagerService: SchoolMangerService) {}
  async addTeacher(school_id: string, dto: AddTeacherDto): Promise<MessageDto> {
    return this.schoolManagerService.addTeacher(school_id, dto);
  }

  async removeTeacher(school_id: string, dto: RemoveTeacherDto): Promise<MessageDto> {
    return this.schoolManagerService.removeTeacher(school_id, dto);
  }

  async getTeachers(id: string, pageOptionsDto: PageOptionsDto): Promise<PageDto<User>> {
    return this.schoolManagerService.getTeachers(id, pageOptionsDto);
  }
}
