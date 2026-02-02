import { Module } from "@nestjs/common";

import { LessonModule } from "../../tenanted/lesson/lesson.module";
import { LessonContentManagerModule } from "../lesson-content-manager/lesson-content-manager.module";
import { LessonManagerService } from "./lesson-manager.service";

@Module({
  imports: [LessonModule, LessonContentManagerModule],
  exports: [LessonManagerService],
  providers: [LessonManagerService],
})
export class LessonManagerModule {}
