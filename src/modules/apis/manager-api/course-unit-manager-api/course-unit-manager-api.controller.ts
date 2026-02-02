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
import { CourseUnit } from "../../../tenanted/course-unit/course-unit.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { CourseUnitManagerApiService } from "./course-unit-manager-api.service";
import { AddLessonToModuleDto } from "./dtos/add-lesson-to-module.dto";
import { CourseUnitSearchOptions } from "./dtos/course-unit-search-option.dto";
import { RemoveLessonFromModuleDto } from "./dtos/remove-lesson-from-module.dto";
import { UpdateCourseUnitDto } from "./dtos/update-course-unit.dto";

@ApiTags("Course Unit API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/module")
export class CourseUnitManagerApiController {
  constructor(private courseUnitManagerApiService: CourseUnitManagerApiService) {}
  @Get()
  async getCourseUnitList(@Query() dto: CourseUnitSearchOptions): Promise<PageDto<CourseUnit>> {
    return this.courseUnitManagerApiService.getCourseUnitList(dto);
  }

  @Get("/:id")
  async getCourseUnit(@Param("id", new ParseUUIDPipe()) id: string): Promise<CourseUnit> {
    return this.courseUnitManagerApiService.getCourseUnit(id);
  }

  @Post()
  async createCourseUnit(@Body() dto: UpdateCourseUnitDto): Promise<CourseUnit> {
    return this.courseUnitManagerApiService.createCourseUnit(dto);
  }

  @Patch("/:id")
  async updateCourseUnit(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateCourseUnitDto
  ): Promise<MessageDto> {
    return this.courseUnitManagerApiService.updateCourseUnit(id, dto);
  }

  @Delete("/:id")
  async removeCourseUnit(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    return this.courseUnitManagerApiService.removeCourseUnit(id);
  }

  @Patch("/:id/lesson")
  async addLesson(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: AddLessonToModuleDto
  ): Promise<MessageDto> {
    return this.courseUnitManagerApiService.addLesson(id, dto);
  }

  @Delete("/:id/lesson")
  async deleteLesson(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: RemoveLessonFromModuleDto
  ): Promise<MessageDto> {
    return this.courseUnitManagerApiService.removeLesson(id, dto);
  }
}
