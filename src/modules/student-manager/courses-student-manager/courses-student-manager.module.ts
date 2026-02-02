import { Module } from "@nestjs/common";

import { CourseModule } from "../../tenanted/course/course.module";
import { CourseLikeModule } from "../../tenanted/course-like/course-like.module";
import { CourseRatingModule } from "../../tenanted/course-rating/course-rating.module";
import { StudentModule } from "../../tenanted/student/student.module";
import { StudentCoursesManagerService } from "./courses-student-manager.service";
import { CourseUnitModule } from "../../tenanted/course-unit/course-unit.module";
import { LessonModule } from "../../tenanted/lesson/lesson.module";

@Module({
  imports: [CourseModule, StudentModule, CourseLikeModule, CourseUnitModule, CourseRatingModule, LessonModule],
  providers: [StudentCoursesManagerService],
  exports: [StudentCoursesManagerService],
})
export class StudentCoursesManagerModule {}
