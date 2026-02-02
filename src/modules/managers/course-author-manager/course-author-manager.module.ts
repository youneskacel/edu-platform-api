import { Module } from "@nestjs/common";

import { CourseModule } from "../../tenanted/course/course.module";
import { CourseAuthorModule } from "../../tenanted/course-authors/course-authors.module";
import { CourseAuthorManagerService } from "./course-author-manager.service";

@Module({
  imports: [CourseModule, CourseAuthorModule],
  providers: [CourseAuthorManagerService],
  exports: [CourseAuthorManagerService],
})
export class CourseAuthorManagerModule {}
