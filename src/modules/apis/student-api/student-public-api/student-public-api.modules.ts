import { Module } from "@nestjs/common";

import { StudentProjectManagerModule } from "../../../managers/student-project-manager/student-project-manager.module";
import { StudentCoursesManagerModule } from "../../../student-manager/courses-student-manager/courses-student-manager.module";
import { CourseModule } from "../../../tenanted/course/course.module";
import { LessonModule } from "../../../tenanted/lesson/lesson.module";
import { LessonContentModule } from "../../../tenanted/lesson-content/lesson-content.module";
import { StudentPublicApiController } from "./student-public-api.controller";
import { StudentPublicApiService } from "./student-public-api.services";

@Module({
  imports: [CourseModule, LessonModule, StudentCoursesManagerModule, LessonContentModule, StudentProjectManagerModule],
  providers: [StudentPublicApiService],
  controllers: [StudentPublicApiController],
})
export class StudentPublicApiModule {}
