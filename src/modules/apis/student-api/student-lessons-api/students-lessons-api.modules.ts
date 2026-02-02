import { Module } from "@nestjs/common";

import { LessonManagerModule } from "../../../managers/lesson-manager/lesson-manager.module";
import { StudentModulesApiController } from "./students-lessons-api.controller";
import { StudentLessonsApiService } from "./students-lessons-api.services";
import {
  SchoolStudentManagerApiService
} from "../../manager-api/school-student-manager-api/school-student-manager-api.service";
import { SchoolStudentsManagerModule } from "../../../managers/school-students-manager/school-students-manager.module";
import { S3Module } from "../../../../providers/s3/s3.module";
import { StudentModule } from "../../../tenanted/student/student.module";
import { CourseModule } from "../../../tenanted/course/course.module";
import { CourseUnitModule } from "../../../tenanted/course-unit/course-unit.module";

@Module({
  imports: [LessonManagerModule, SchoolStudentsManagerModule, S3Module, StudentModule, CourseModule, CourseUnitModule],
  providers: [StudentLessonsApiService, SchoolStudentManagerApiService],
  controllers: [StudentModulesApiController],
})
export class StudentLessonsApiModule {}
