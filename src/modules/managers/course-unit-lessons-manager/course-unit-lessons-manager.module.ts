import { Module } from "@nestjs/common";

import { CourseUnitModule } from "../../tenanted/course-unit/course-unit.module";
import { LessonModule } from "../../tenanted/lesson/lesson.module";
import { CourseUnitLessonsManagerService } from "./course-unit-lessons-manager.service";

@Module({
  imports: [CourseUnitModule, LessonModule],
  exports: [CourseUnitLessonsManagerService],
  providers: [CourseUnitLessonsManagerService],
})
export class CourseUnitLessonsManagerModule {}
