import { Module } from "@nestjs/common";

import { S3Module } from "../../../../providers/s3/s3.module";
import { SchoolStudentsManagerModule } from "../../../managers/school-students-manager/school-students-manager.module";
import { StudentModule } from "../../../tenanted/student/student.module";
import { SchoolStudentManagerApiController } from "./school-student-manager-api.controller";
import { SchoolStudentManagerApiService } from "./school-student-manager-api.service";

@Module({
  imports: [SchoolStudentsManagerModule, S3Module, StudentModule],
  providers: [SchoolStudentManagerApiService],
  controllers: [SchoolStudentManagerApiController],
})
export class SchoolStudentManagerApiModule {}
