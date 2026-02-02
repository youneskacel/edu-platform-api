import { Module } from "@nestjs/common";

import { CourseProgressModule } from "../../tenanted/course-progress/course-progress.module";
import { StudentManagerModule } from "../student-manager/student-manager.module";
import { StudentProgressManagerService } from "./student-progress-manager.service";
import { LessonContentManagerModule } from "../lesson-content-manager/lesson-content-manager.module";

@Module({
  imports: [CourseProgressModule, StudentManagerModule, LessonContentManagerModule],
  providers: [StudentProgressManagerService],
  exports: [StudentProgressManagerService],
})
export class StudentProgressManagerModule {}
