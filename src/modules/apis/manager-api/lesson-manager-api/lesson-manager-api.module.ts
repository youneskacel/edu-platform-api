import { Module } from "@nestjs/common";

import { IntegrationManagerModule } from "../../../managers/content-integration-manager/content-integration-manager.module";
import { LessonManagerModule } from "../../../managers/lesson-manager/lesson-manager.module";
import { SkillManagerModule } from "../../../managers/skill-manager/skill-manager.module";
import { LessonManagerApiController } from "./lesson-manager-api.controller";
import { LessonManagerApiService } from "./lesson-manager-api.service";

@Module({
  imports: [LessonManagerModule, SkillManagerModule, IntegrationManagerModule],
  providers: [LessonManagerApiService],
  controllers: [LessonManagerApiController],
})
export class LessonManagerApiModule {}
