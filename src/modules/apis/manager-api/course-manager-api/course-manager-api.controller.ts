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
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { Course } from "../../../tenanted/course/course.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { ParseImagePipe } from "../../../utils/parser/parse-image.pipe";
import { FILE_SCHEMA } from "../../../utils/swagger/file-schema.swagger";
import { CourseManagerApiService } from "./course-manager-api.service";
import { AddAuthorDto } from "./dtos/add-author.dto";
import { AddModuleToCourseDto } from "./dtos/add-module-to-course.dto";
import { CourseSearchOptions } from "./dtos/course-search-option.dto";
import { RemoveAuthorDto } from "./dtos/remove-author.dto";
import { RemoveModuleFromCourseDto } from "./dtos/remove-module-from-course.dto";
import { UpdateCoursetDto } from "./dtos/update-course.dto";

@ApiTags("Course API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/course")
export class CourseManagerApiController {
  constructor(private courseManagerApiService: CourseManagerApiService) {}
  @Get()
  async getCourseList(@Query() dto: CourseSearchOptions): Promise<PageDto<Course>> {
    return this.courseManagerApiService.getCourseList(dto);
  }

  @Get("/:id")
  async getCourse(@Param("id", new ParseUUIDPipe()) id: string): Promise<Course> {
    return this.courseManagerApiService.getCourse(id);
  }

  @Post()
  async createCourse(@Body() dto: UpdateCoursetDto): Promise<Course> {
    return this.courseManagerApiService.createCourse(dto);
  }

  @Patch("/:id")
  async updateCourse(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: UpdateCoursetDto): Promise<MessageDto> {
    return this.courseManagerApiService.updateCourse(id, dto);
  }

  @Patch("/:id/cover")
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  async updateCover(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Request() request: RequestWithMeta,
    @UploadedFile(new ParseImagePipe(20_000_000))
    file: Express.Multer.File
  ): Promise<MessageDto> {
    return this.courseManagerApiService.updateCover(id, file, request.org_id);
  }

  @Delete("/:id")
  async removeCourse(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    return this.courseManagerApiService.removeCourse(id);
  }

  @Patch("/:id/unit")
  async addModule(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: AddModuleToCourseDto
  ): Promise<MessageDto> {
    return this.courseManagerApiService.addUnit(id, dto);
  }

  @Delete("/:id/unit")
  async deleteModule(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: RemoveModuleFromCourseDto
  ): Promise<MessageDto> {
    return this.courseManagerApiService.removeUnit(id, dto);
  }
}
