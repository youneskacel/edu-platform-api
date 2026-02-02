import { Module } from "@nestjs/common";

import { S3Module } from "../../../../providers/s3/s3.module";
import { CourseCourseUnitManagerModule } from "../../../managers/course-course-unit-manager/course-course-unit-manager.module";
import { CourseManagerModule } from "../../../managers/course-manager/course-manager.module";
import { UsersManagerModule } from "../../../managers/users-manager/users-manager.module";
import { CourseManagerApiController } from "./course-manager-api.controller";
import { CourseManagerApiService } from "./course-manager-api.service";

@Module({
  imports: [CourseManagerModule, CourseCourseUnitManagerModule, S3Module, UsersManagerModule],
  providers: [CourseManagerApiService],
  controllers: [CourseManagerApiController],
})
export class CourseManagerApiModule {}
