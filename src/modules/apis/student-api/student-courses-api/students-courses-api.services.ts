import { Injectable } from "@nestjs/common";

import { StudentCoursesManagerService } from "../../../student-manager/courses-student-manager/courses-student-manager.service";
import { Course } from "../../../tenanted/course/course.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { MyCoursesSearchOptions } from "./dtos/my-courses-search-options.dto";
import { CourseRatingDto } from "./dtos/rating.dto";
import { CourseUnit } from "../../../tenanted/course-unit/course-unit.entity";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";

@Injectable()
export class StudentCoursesApiService {
  constructor(private studentCoursesManagerService: StudentCoursesManagerService) {}

  async updateRating(id: string, course_id: string, dto: CourseRatingDto): Promise<MessageDto> {
    await this.studentCoursesManagerService.updateRating(id, course_id, dto);
    return new MessageDto("rating");
  }

  async removeLike(id: string, course_id: string): Promise<MessageDto> {
    await this.studentCoursesManagerService.removeLike(id, course_id);
    return new MessageDto("unliked");
  }
  async addLike(id: string, course_id: string): Promise<MessageDto> {
    await this.studentCoursesManagerService.like(id, course_id);
    return new MessageDto("liked");
  }

  async getCourses(student_id: string, dto: MyCoursesSearchOptions): Promise<PageDto<Course>> {
    return this.studentCoursesManagerService.getCourses(student_id, dto);
  }

  async getCourseModules(studentID: string, course_id: string): Promise<CourseUnit[]> {
    return this.studentCoursesManagerService.getCourseModules(studentID, course_id);
  }

  async getCourseLessons(studentID: string, module_id: string): Promise<Lesson[]> {
    return this.studentCoursesManagerService.getCourseLessons(studentID, module_id);
  }

  async getCourse(student_id: string, class_id: string): Promise<Course> {
    return this.studentCoursesManagerService.getCourse(student_id, class_id);
  }

  async getCourseContent(student_id: string, class_id: string): Promise<Course> {
    return this.studentCoursesManagerService.getCourseContent(student_id, class_id);
  }
}
