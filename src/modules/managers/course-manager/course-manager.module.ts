import { Module } from "@nestjs/common";

import { CourseModule } from "../../tenanted/course/course.module";
import { CourseManagerService } from "./course-manager.service";

@Module({
  imports: [CourseModule],
  providers: [CourseManagerService],
  exports: [CourseManagerService],
})
export class CourseManagerModule {}
