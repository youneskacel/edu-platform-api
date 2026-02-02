import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { Course } from "../../../tenanted/course/course.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { MyCoursesSearchOptions } from "./dtos/my-courses-search-options.dto";
import { CourseRatingDto } from "./dtos/rating.dto";
import { StudentCoursesApiService } from "./students-courses-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { CourseUnit } from "../../../tenanted/course-unit/course-unit.entity";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";

@ApiTags("Course API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("student")
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
export class StudentCoursesApiController {
  constructor(private studentClasssesApiService: StudentCoursesApiService) {}

  @Get("/course")
  async getCourses(
    @Request() request: RequestWithMeta,
    @Query() pageOptionsDto: MyCoursesSearchOptions
  ): Promise<PageDto<Course>> {
    return this.studentClasssesApiService.getCourses(request.user.studentID, pageOptionsDto);
  }

  @Get("/course/:course_id")
  async getCourse(
    @Request() request: RequestWithMeta,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<Course> {
    return this.studentClasssesApiService.getCourse(request.user.studentID, course_id);
  }

  @Get("/course/:course_id/modules")
  async getCourseModules(
    @Request() request: RequestWithMeta,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<CourseUnit[]> {
    return this.studentClasssesApiService.getCourseModules(request.user.studentID, course_id);
  }

  @Get("/modules/:module_id/lessons")
  async getCourseLessons(
    @Request() request: RequestWithMeta,
    @Param("module_id", new ParseUUIDPipe()) module_id: string
  ): Promise<Lesson[]> {
    return this.studentClasssesApiService.getCourseLessons(request.user.studentID, module_id);
  }

  @Patch("/course/:course_id/like/add")
  async addLike(
    @Request() request: RequestWithMeta,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<MessageDto> {
    return this.studentClasssesApiService.addLike(request.user.studentID, course_id);
  }

  @Patch("/course/:course_id/like/remove")
  async removeLike(
    @Request() request: RequestWithMeta,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<MessageDto> {
    return this.studentClasssesApiService.removeLike(request.user.studentID, course_id);
  }

  @Patch("/course/:course_id/rating")
  async addRating(
    @Request() request: RequestWithMeta,
    @Body() dto: CourseRatingDto,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<MessageDto> {
    return this.studentClasssesApiService.updateRating(request.user.studentID, course_id, dto);
  }

  @Get("/course/:course_id/content")
  async getCourseContent(
    @Request() request: RequestWithMeta,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<Course> {
    return this.studentClasssesApiService.getCourseContent(request.user.studentID, course_id);
  }
}
