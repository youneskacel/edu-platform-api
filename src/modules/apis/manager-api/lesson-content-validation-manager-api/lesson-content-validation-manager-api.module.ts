import { Module } from "@nestjs/common";

import { LessonContentValidationManagerModule } from "../../../managers/lesson-content-validation-manager/lesson-content-validation-manager.module";
import { LessonContentModule } from "../../../tenanted/lesson-content/lesson-content.module";
import { LessonContentManagerApiController } from "./lesson-content-validation-manager-api.controller";
import { LessonContentValidationManagerApiService } from "./lesson-content-validation-manager-api.service";

@Module({
  imports: [LessonContentValidationManagerModule, LessonContentModule],
  providers: [LessonContentValidationManagerApiService],
  controllers: [LessonContentManagerApiController],
})
export class LessonContentValidationManagerApiModule {}
