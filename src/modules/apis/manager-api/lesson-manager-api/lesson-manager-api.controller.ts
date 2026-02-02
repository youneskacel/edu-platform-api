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
  Query,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { Integration } from "../../../tenanted/integration/integration.entity";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";
import { Skill } from "../../../tenanted/skills/skill.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { AddIntegrationDto } from "./dtos/add-integration.dto";
import { AddSkillDto } from "./dtos/add-skill.dto";
import { LessonSearchOptions } from "./dtos/lesson-search-option.dto";
import { RemoveIntegrationDto } from "./dtos/remove-integration.dto";
import { RemoveSkillDto } from "./dtos/remove-skill.dto";
import { UpdateLessonDto } from "./dtos/update-lesson.dto";
import { LessonManagerApiService } from "./lesson-manager-api.service";

@ApiTags("Lesson API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/lesson")
export class LessonManagerApiController {
  constructor(private lessonManagerApiService: LessonManagerApiService) {}
  @Get()
  async getLessonList(@Query() dto: LessonSearchOptions): Promise<PageDto<Lesson>> {
    return this.lessonManagerApiService.getLessonList(dto);
  }

  @Get("/:id")
  async getLesson(@Param("id", new ParseUUIDPipe()) id: string): Promise<Lesson> {
    return this.lessonManagerApiService.getLesson(id);
  }

  @Post()
  async createLesson(@Body() dto: UpdateLessonDto): Promise<Lesson> {
    return this.lessonManagerApiService.createLesson(dto);
  }

  @Patch("/:id")
  async updateLesson(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: UpdateLessonDto): Promise<MessageDto> {
    return this.lessonManagerApiService.updateLesson(id, dto);
  }

  @Get("/:id/integration")
  async getIntegrations(@Param("id", new ParseUUIDPipe()) id: string): Promise<Integration[]> {
    return this.lessonManagerApiService.getIntegrations(id);
  }

  @Patch("/:id/integration")
  async addIntegration(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: AddIntegrationDto
  ): Promise<MessageDto> {
    return this.lessonManagerApiService.addIntegration(id, dto);
  }

  @Delete("/:id/integration")
  async removeIntegration(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: RemoveIntegrationDto
  ): Promise<MessageDto> {
    return this.lessonManagerApiService.removeIntegration(id, dto);
  }

  @Get("/:id/skill")
  async getSkills(@Param("id", new ParseUUIDPipe()) content_id: string): Promise<Skill[]> {
    return this.lessonManagerApiService.getSkills(content_id);
  }

  @Patch("/:id/skill")
  async addSkill(@Param("id", new ParseUUIDPipe()) content_id: string, @Body() dto: AddSkillDto): Promise<MessageDto> {
    return this.lessonManagerApiService.addSkill(content_id, dto);
  }

  @Delete("/:id/skill")
  async removeSkill(
    @Param("id", new ParseUUIDPipe()) content_id: string,
    @Body() dto: RemoveSkillDto
  ): Promise<MessageDto> {
    return this.lessonManagerApiService.removeSkill(content_id, dto);
  }

  @Delete("/:id")
  async removeLesson(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    return this.lessonManagerApiService.removeLesson(id);
  }
}
