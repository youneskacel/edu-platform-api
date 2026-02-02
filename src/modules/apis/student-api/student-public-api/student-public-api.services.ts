import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";

import { StudentProjectManagerService } from "../../../managers/student-project-manager/student-project-manager.service";
import { StudentCoursesManagerService } from "../../../student-manager/courses-student-manager/courses-student-manager.service";
import { Course } from "../../../tenanted/course/course.entity";
import { CourseService } from "../../../tenanted/course/course.service";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";
import { LessonService } from "../../../tenanted/lesson/lesson.service";
import { LessonContent } from "../../../tenanted/lesson-content/lesson-content.entity";
import { LessonContentService } from "../../../tenanted/lesson-content/lesson-content.service";
import { StudentProject } from "../../../tenanted/student-project/student-project.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { MyCoursesSearchOptions } from "./dtos/my-courses-search-options.dto";

@Injectable()
export class StudentPublicApiService {
  constructor(
    private courseService: CourseService,
    private lessonService: LessonService,
    private lessonContentService: LessonContentService,
    private courseManagerServiceStudent: StudentCoursesManagerService,
    private projectManagerService: StudentProjectManagerService
  ) {}

  async getProject(id: string): Promise<StudentProject> {
    return this.projectManagerService.getProject(id);
  }

  async getCourses(dto: MyCoursesSearchOptions): Promise<PageDto<Course>> {
    return this.courseManagerServiceStudent.getPublicCourses(dto);
  }

  async getCourseContent(id: string): Promise<Course> {
    return this.courseService.getCourseContent(id);
  }

  async getLesson(course_id: string, lesson_id: string): Promise<Lesson> {
    const course = await this.courseService.findOne({ where: { id: course_id } });
    if (!course) throw new NotFoundException("course doesn't exist");
    if (!course.public) throw new UnauthorizedException("course is private");
    return this.lessonService.findOne({ where: { id: lesson_id }, relations: { integrations: true } });
  }

  async getLessonContentList(course_id: string, lesson_id: string): Promise<LessonContent[]> {
    const course = await this.courseService.findOne({ where: { id: course_id } });
    if (!course) throw new NotFoundException("course doesn't exist");
    if (!course.public) throw new UnauthorizedException("course is private");
    return this.lessonContentService.find({ lesson: { id: lesson_id } }, { validations: true });
  }
}
