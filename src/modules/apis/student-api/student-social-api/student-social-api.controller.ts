import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { StudentSocial } from "../../../tenanted/student-social/student-social.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { CreateStudentSocialDto } from "./dtos/create-student-social.dto";
import { UpdateStudentSocialDto } from "./dtos/update-student-social.dto";
import { StudentSocialApiService } from "./student-social-api.service";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";

@ApiTags("Student Socials API (Student)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
@Controller("student/:student_id")
export class StudentSocialApiController {
  constructor(private studentSocialApiService: StudentSocialApiService) {}

  @Get("/social")
  async getStudentSocials(@Param("student_id", new ParseUUIDPipe()) student_id: string): Promise<StudentSocial[]> {
    return this.studentSocialApiService.getStudentSocials(student_id);
  }

  @Post("/social")
  async createSocialLink(
    @Param("student_id", new ParseUUIDPipe()) student_id: string,
    @Body() dto: CreateStudentSocialDto
  ): Promise<StudentSocial> {
    return this.studentSocialApiService.createSocialLink(student_id, dto);
  }

  @Delete("/social/:social_id")
  async deleteSocialLink(
    @Param("student_id", new ParseUUIDPipe()) student_id: string,
    @Param("social_id", new ParseUUIDPipe()) social_id: string
  ): Promise<MessageDto> {
    return this.studentSocialApiService.deleteSocialLink(student_id, social_id);
  }

  @Patch("/social/:social_id")
  async updateSocialLink(
    @Param("student_id", new ParseUUIDPipe()) student_id: string,
    @Param("social_id", new ParseUUIDPipe()) social_id: string,
    @Body() dto: UpdateStudentSocialDto
  ): Promise<MessageDto> {
    return this.studentSocialApiService.updateSocialLink(student_id, social_id, dto);
  }
}
