import { Module } from "@nestjs/common";

import { CourseUnitLessonsManagerModule } from "../../../managers/course-unit-lessons-manager/course-unit-lessons-manager.module";
import { CourseUnitManagerModule } from "../../../managers/course-unit-manager/course-unit-manager.module";
import { CourseUnitManagerApiController } from "./course-unit-manager-api.controller";
import { CourseUnitManagerApiService } from "./course-unit-manager-api.service";

@Module({
  imports: [CourseUnitManagerModule, CourseUnitLessonsManagerModule],
  providers: [CourseUnitManagerApiService],
  controllers: [CourseUnitManagerApiController],
})
export class CourseUnitManagerApiModule {}
