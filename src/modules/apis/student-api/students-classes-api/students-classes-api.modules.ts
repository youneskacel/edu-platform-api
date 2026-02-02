import { Module } from "@nestjs/common";

import { ClassMentorManagerModule } from "../../../managers/class-mentor-manager/class-mentor-manager.module";
import { StudentClassesManagerModule } from "../../../student-manager/classes-student-manager/classes-student-manager.module";
import { StudentClassesApiController } from "./students-classes-api.controller";
import { StudentClassesApiService } from "./students-classes-api.services";
import { StudentModule } from "../../../tenanted/student/student.module";

@Module({
  imports: [StudentClassesManagerModule, ClassMentorManagerModule, StudentModule],
  providers: [StudentClassesApiService],
  controllers: [StudentClassesApiController],
})
export class StudentClassesApiModule {}
