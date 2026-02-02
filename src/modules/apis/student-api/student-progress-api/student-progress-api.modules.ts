import { Module } from "@nestjs/common";

import { StudenProgressApiController } from "./student-progress-api.controller";
import { StudentProgressManagerModule } from "../../../managers/student-progress-manager/student-progress-manager.module";

@Module({
  imports: [StudentProgressManagerModule],
  controllers: [StudenProgressApiController],
})
export class StudentProgressApiModule {}
