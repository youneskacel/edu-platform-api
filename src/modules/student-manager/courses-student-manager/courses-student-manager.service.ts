import { Injectable, NotFoundException } from "@nestjs/common";

import { MyCoursesSearchOptions } from "../../apis/student-api/student-courses-api/dtos/my-courses-search-options.dto";
import { CourseRatingDto } from "../../apis/student-api/student-courses-api/dtos/rating.dto";
import { Course } from "../../tenanted/course/course.entity";
import { CourseService } from "../../tenanted/course/course.service";
import { CourseLikeService } from "../../tenanted/course-like/course-like.service";
import { CourseRatingService } from "../../tenanted/course-rating/course-rating.service";
import { StudentService } from "../../tenanted/student/student.service";
import { PageDto } from "../../utils/dtos/page.dto";
import { CourseUnit } from "../../tenanted/course-unit/course-unit.entity";
import { CourseUnitService } from "../../tenanted/course-unit/course-unit.service";
import { Lesson } from "../../tenanted/lesson/lesson.entity";
import { LessonService } from "../../tenanted/lesson/lesson.service";

@Injectable()
export class StudentCoursesManagerService {
  constructor(
    private ratingService: CourseRatingService,
    private courseService: CourseService,
    private courseLikeService: CourseLikeService,
    private courseUnitService: CourseUnitService,
    private lessonService: LessonService,
    private studentService: StudentService
  ) {}

  async updateRating(id: string, course_id: string, dto: CourseRatingDto): Promise<void> {
    const rating = await this.ratingService.findOne({ where: { student: { id }, course: { id: course_id } } });
    if (rating) {
      await this.ratingService.update(rating.id, { rating: dto.rating });
    }
    this.ratingService.create({
      student: await this.studentService.findOne({ where: { id } }),
      course: await this.courseService.findOne({ where: { id: course_id } }),
      rating: dto.rating,
    });
  }

  async removeLike(id: string, course_id: string): Promise<void> {
    const like = await this.courseLikeService.findOne({ where: { course: { id: course_id }, student: { id } } });
    if (!like) {
      throw new NotFoundException("you didn't like with course");
    }
    await this.courseLikeService.update(like.id, { liked: false });
  }

  async like(id: string, course_id: string): Promise<void> {
    const student = await this.studentService.findOne({ where: { id } });
    const course = await this.courseService.findOne({ where: { id: course_id } });
    const like = await this.courseLikeService.findOne({ where: { student: { id: id }, course: { id: course_id } } });

    if (!course) {
      throw new NotFoundException("course doesn't exist");
    }

    if (!like) {
      await this.courseLikeService.create({ student, course, liked: true });
      return;
    }

    await this.courseLikeService.update(like.id, { liked: true });
  }

  async checkCoursePermission(student_id: string, course_id: string): Promise<boolean> {
    const course = await this.courseService.findOne({ where: { id: course_id } });
    if (course.public) return true;
    // #TODO check pemission
    return this.courseService.checkStudentAccess(student_id, course_id);
  }

  async getCourses(student_id: string, dto: MyCoursesSearchOptions): Promise<PageDto<Course>> {
    return this.courseService.findByStudent(student_id, dto);
  }

  async getCourseModules(studentID: string, course_id: string): Promise<CourseUnit[]> {
    return this.courseUnitService.getByStudentAndCourse(studentID, course_id);
  }

  async getCourseLessons(studentID: string, module_id: string): Promise<Lesson[]> {
    return this.lessonService.getByStudentAndUnit(studentID, module_id);
  }

  async getPublicCourses(dto: MyCoursesSearchOptions): Promise<PageDto<Course>> {
    return this.courseService.findAllPublic(dto);
  }

  async getCourse(student_id: string, course_id: string): Promise<Course> {
    return this.courseService.findOne({
      where: { id: course_id },
    });
  }

  async getCourseContent(student_id: string, course_id: string): Promise<Course> {
    return this.courseService.findOne({
      where: {
        id: course_id,
        active: true,
        units: {
          active: true,
          lessons: {
            active: true,
          },
        },
      },
      relations: {
        units: {
          lessons: {
            skills: true,
          },
        },
      },
    });
  }
}
