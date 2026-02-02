import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe, Patch,
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common"
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";
import { LessonContent } from "../../../tenanted/lesson-content/lesson-content.entity";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { StudentLessonsApiService } from "./students-lessons-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { LastVisitedUnitAndLessonDto } from "../../manager-api/school-student-manager-api/dtos/last-visited-unit-and-lesson.dto";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { LastVisitedData } from "../../../tenanted/student/interfaces";

@ApiTags("Lesson API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("student/lesson")
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
export class StudentModulesApiController {
  constructor(private studentLessonsApiService: StudentLessonsApiService) {}

  @Get(":courseId/last-visited")
  async getLastVisitedData(
    @Request() request: RequestWithMeta,
    @Param("courseId", new ParseUUIDPipe()) courseId: string
  ): Promise<LastVisitedData>{
    return this.studentLessonsApiService.getLastVisitedData(request.user.studentID, courseId);
  }

  @Get(":id")
  async getLesson(@Request() request: RequestWithMeta, @Param("id", new ParseUUIDPipe()) id: string): Promise<Lesson> {
    return this.studentLessonsApiService.getLesson(id);
  }

  @Get(":id/content")
  async getLessonContent(
    @Request() request: RequestWithMeta,
    @Param("id", new ParseUUIDPipe()) id: string
  ): Promise<LessonContent[]> {
    return this.studentLessonsApiService.getLessonContentList(id);
  }

  @Patch("last-visited")
  async updateLastVisitedData(
    @Request() request: RequestWithMeta,
    @Body() dto: LastVisitedUnitAndLessonDto
  ): Promise<MessageDto> {
    return this.studentLessonsApiService.updateLastVisitedData(request.user.studentID, dto);
  }
}
