import { Module } from "@nestjs/common";

import { CourseUnitModule } from "../../tenanted/course-unit/course-unit.module";
import { CourseUnitManagerService } from "./course-unit-manager.service";

@Module({
  imports: [CourseUnitModule],
  exports: [CourseUnitManagerService],
  providers: [CourseUnitManagerService],
})
export class CourseUnitManagerModule {}
