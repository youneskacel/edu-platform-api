import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../../auth/guards/role-auth.guard";
import { Role } from "../../../../tenanted/user/enums/role.enum";
import { User } from "../../../../tenanted/user/user.entity";
import { MessageDto } from "../../../../utils/dtos/message.dto";
import { PageDto } from "../../../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../../../utils/dtos/page-option.dto";
import { AddTeacherDto } from "../dtos/add-teacher.dto";
import { SchoolTeachersApiService } from "./school-teachers-api.service";

@ApiTags("Teacher API (Admin)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("admin/school")
export class SchoolTeachersApiController {
  constructor(private schoolTeacherApiService: SchoolTeachersApiService) {}
  @Get(":id/teacher")
  async getTeachers(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Query() pageOptionsDto: PageOptionsDto
  ): Promise<PageDto<User>> {
    return this.schoolTeacherApiService.getTeachers(id, pageOptionsDto);
  }

  @Post(":id/teacher")
  async addTeacher(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AddTeacherDto): Promise<MessageDto> {
    return this.schoolTeacherApiService.addTeacher(id, dto);
  }

  @Delete(":id/teacher")
  async removeTeacher(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AddTeacherDto): Promise<MessageDto> {
    return this.schoolTeacherApiService.removeTeacher(id, dto);
  }
}
