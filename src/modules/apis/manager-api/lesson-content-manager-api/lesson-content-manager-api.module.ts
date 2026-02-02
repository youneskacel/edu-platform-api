import { Module } from "@nestjs/common";

import { LessonContentManagerModule } from "../../../managers/lesson-content-manager/lesson-content-manager.module";
import { LessonContentManagerApiController } from "./lesson-content-manager-api.controller";
import { LessonContentManagerApiService } from "./lesson-content-manager-api.service";

@Module({
  imports: [LessonContentManagerModule],
  providers: [LessonContentManagerApiService],
  controllers: [LessonContentManagerApiController],
})
export class LessonContentManagerApiModule {}
