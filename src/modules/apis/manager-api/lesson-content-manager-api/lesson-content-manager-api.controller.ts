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

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { LessonContent } from "../../../tenanted/lesson-content/lesson-content.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { CreateLessonContentDto } from "./dtos/create-content-lesson.dto";
import { UpdateLessonContentDto } from "./dtos/update-content-lesson.dto";
import { LessonContentManagerApiService } from "./lesson-content-manager-api.service";

@ApiTags("Lesson Content API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/lesson/:id/content")
export class LessonContentManagerApiController {
  constructor(private lessonContentManagerApiService: LessonContentManagerApiService) {}

  @Post()
  async createLessonContent(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: CreateLessonContentDto
  ): Promise<LessonContent> {
    return this.lessonContentManagerApiService.createLessonContent(id, dto);
  }

  @Get()
  async getLessonContent(@Param("id", new ParseUUIDPipe()) id: string): Promise<LessonContent[]> {
    return this.lessonContentManagerApiService.getLessonContent(id);
  }

  @Get("/:content_id")
  async getLessonContentById(@Param("content_id", new ParseUUIDPipe()) id: string): Promise<LessonContent> {
    return this.lessonContentManagerApiService.getLessonContentById(id);
  }

  @Patch("/:content_id")
  async updateLessonContent(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Param("content_id", new ParseUUIDPipe()) content_id: string,
    @Body() dto: UpdateLessonContentDto
  ): Promise<MessageDto> {
    return this.lessonContentManagerApiService.updateLessonContent(id, content_id, dto);
  }

  @Delete("/:content_id")
  async removeLessonContent(@Param("content_id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    return this.lessonContentManagerApiService.removeLessonContent(id);
  }
}
