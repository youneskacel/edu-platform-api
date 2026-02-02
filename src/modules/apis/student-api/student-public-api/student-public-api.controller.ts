import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Query,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Course } from "../../../tenanted/course/course.entity";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";
import { LessonContent } from "../../../tenanted/lesson-content/lesson-content.entity";
import { StudentProject } from "../../../tenanted/student-project/student-project.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { MyCoursesSearchOptions } from "./dtos/my-courses-search-options.dto";
import { StudentPublicApiService } from "./student-public-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";

@ApiTags("Public API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseInterceptors(ClassSerializerInterceptor)
@Controller("student/public")
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
export class StudentPublicApiController {
  constructor(private studentPublicApiService: StudentPublicApiService) {}

  @Get("/course")
  async getCourses(@Query() pageOptionsDto: MyCoursesSearchOptions): Promise<PageDto<Course>> {
    return this.studentPublicApiService.getCourses(pageOptionsDto);
  }

  @Get("/course/:course_id/lesson/:id")
  async getLesson(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<Lesson> {
    return this.studentPublicApiService.getLesson(course_id, id);
  }

  @Get("/course/:course_id/content")
  async getContent(@Param("course_id", new ParseUUIDPipe()) course_id: string): Promise<Course> {
    return this.studentPublicApiService.getCourseContent(course_id);
  }

  @Get("/course/:course_id/:id/content")
  async getLessonContent(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Param("course_id", new ParseUUIDPipe()) course_id: string
  ): Promise<LessonContent[]> {
    return this.studentPublicApiService.getLessonContentList(course_id, id);
  }

  @Get("/project/:id")
  async getProject(@Param("id", new ParseUUIDPipe()) id: string): Promise<StudentProject> {
    return this.studentPublicApiService.getProject(id);
  }
}
