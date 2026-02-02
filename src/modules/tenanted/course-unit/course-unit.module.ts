import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { CourseUnit } from "./course-unit.entity";
import { CourseUnitService } from "./course-unit.service";

@Module({
  imports: [TypeOrmModule.forFeature([CourseUnit])],
  providers: [CourseUnitService],
  exports: [CourseUnitService],
})
export class CourseUnitModule {}
