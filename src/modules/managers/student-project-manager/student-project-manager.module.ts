import { Module } from "@nestjs/common";

import { StudentProjectModule } from "../../tenanted/student-project/student-project.module";
import { StudentProjectManagerService } from "./student-project-manager.service";

@Module({
  imports: [StudentProjectModule],
  providers: [StudentProjectManagerService],
  exports: [StudentProjectManagerService],
})
export class StudentProjectManagerModule {}
