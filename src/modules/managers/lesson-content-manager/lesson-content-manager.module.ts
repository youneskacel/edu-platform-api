import { Module } from "@nestjs/common";

import { LessonModule } from "../../tenanted/lesson/lesson.module";
import { LessonContentModule } from "../../tenanted/lesson-content/lesson-content.module";
import { LessonContentManagerService } from "./lesson-content-manager.service";

@Module({
  imports: [LessonModule, LessonContentModule],
  exports: [LessonContentManagerService],
  providers: [LessonContentManagerService],
})
export class LessonContentManagerModule {}
