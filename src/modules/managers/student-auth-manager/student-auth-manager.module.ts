import { Module } from "@nestjs/common";

import { S3Module } from "../../../providers/s3/s3.module";
import { StudentModule } from "../../tenanted/student/student.module";
import { StudentAuthManagerService } from "./student-auth-manager.service";

@Module({
  imports: [StudentModule, S3Module],
  providers: [StudentAuthManagerService],
  exports: [StudentAuthManagerService],
})
export class StudentAuthManagerModule {}
