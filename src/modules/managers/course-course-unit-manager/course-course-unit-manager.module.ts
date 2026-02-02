import { Module } from "@nestjs/common";

import { CourseModule } from "../../tenanted/course/course.module";
import { CourseUnitModule } from "../../tenanted/course-unit/course-unit.module";
import { CourseCourseUnitManagerService } from "./course-course-unit-manager.service";

@Module({
  imports: [CourseUnitModule, CourseModule],
  exports: [CourseCourseUnitManagerService],
  providers: [CourseCourseUnitManagerService],
})
export class CourseCourseUnitManagerModule {}
