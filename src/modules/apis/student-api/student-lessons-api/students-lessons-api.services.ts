import { Injectable, NotFoundException } from "@nestjs/common";

import { LessonManagerService } from "../../../managers/lesson-manager/lesson-manager.service";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";
import { LessonContent } from "../../../tenanted/lesson-content/lesson-content.entity";
import { StudentService } from "../../../tenanted/student/student.service";
import { LastVisitedUnitAndLessonDto } from "../../manager-api/school-student-manager-api/dtos/last-visited-unit-and-lesson.dto";
import { LastVisitedData } from "../../../tenanted/student/interfaces";
import { CourseService } from "../../../tenanted/course/course.service";
import { CourseUnitService } from "../../../tenanted/course-unit/course-unit.service";
@Injectable()
export class StudentLessonsApiService {
  constructor(private lessonManagerService: LessonManagerService, private studentService: StudentService,
    private courseService: CourseService, private courseUnitService: CourseUnitService) {}

  async getLesson(id: string): Promise<Lesson> {
    return this.lessonManagerService.getLesson(id, { integrations: true, skills: true });
  }

  async getLessonContentList(id: string): Promise<LessonContent[]> {
    const lesson = await this.lessonManagerService.getLesson(id, { contents: { validations: true } });
    return lesson.contents;
  }

  async getLastVisitedData(student_id: string, course_id: string): Promise<LastVisitedData> {
    const course = await this.courseService.findOne({ where: { id: course_id } });
    if(!course) throw new NotFoundException(`Course ${course_id} doesn't exist`);

    const { lastVisitedUnitId, lastVisitedLessonId, lastVisitedCourseId } = await this.studentService
    .getLastVisitedData(student_id, course_id);

    if(!lastVisitedLessonId) throw new NotFoundException("last visited lesson not found");
    if(!lastVisitedUnitId) throw new NotFoundException("last visited unit not found");
    if(!lastVisitedCourseId) throw new NotFoundException("last visited course not found");

    return { lastVisitedUnitId, lastVisitedLessonId, lastVisitedCourseId };
  }

  async updateLastVisitedData(student_id: string, dto: LastVisitedUnitAndLessonDto) {
    const course = await this.courseService.findOne({ where: { id: dto.courseId } });
    if(!course) throw new NotFoundException(`Course ${dto.courseId} doesn't exist`);

    const unit = await this.courseUnitService.findOne({ where: { id: dto.unitId } });
    if(!unit) throw new NotFoundException(`Module ${dto.unitId} doesn't exist`);

    const lesson = await this.lessonManagerService.getLesson(dto.lessonId);
    if(!lesson) throw new NotFoundException(`Lesson ${dto.lessonId} doesn't exist`);

    const relation = await this.courseService.findOne({
      where: {
        id: dto.courseId,
        active: true,
        units: {
          id: dto.unitId,
          active: true,
          lessons: {
            id: dto.lessonId,
            active: true,
          },
        },
      },
      relations: {
        units: {
          lessons: true,
        },
      },
    });

    if(!relation) throw new NotFoundException(`There are no relations between course, module and lesson ids`);

    return await this.studentService.updateLastVisitedData(student_id, { lesson, unit, course });
  }
}
