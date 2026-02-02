import { Module } from "@nestjs/common";

import { StudentModule } from "../../../tenanted/student/student.module";
import { StudentGoalModule } from "../../../tenanted/student-goal/student-goal.module";
import { StudenGoalApiController } from "./student-goal-api.controller";
import { StudentGoalApiService } from "./student-goal-api.services";

@Module({
  imports: [StudentGoalModule, StudentModule],
  providers: [StudentGoalApiService],
  controllers: [StudenGoalApiController],
})
export class StudentGoalApiModule {}
