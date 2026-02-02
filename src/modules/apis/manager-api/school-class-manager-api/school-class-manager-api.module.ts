import { Module } from "@nestjs/common";

import { S3Module } from "../../../../providers/s3/s3.module";
import { OrganizationCustomizationModule } from "../../../core/organization-customization/organization-customization.module";
import { ClassMentorManagerModule } from "../../../managers/class-mentor-manager/class-mentor-manager.module";
import { SchoolClassManagerModule } from "../../../managers/school-class-manager/school-class-manager.module";
import { SchoolClassManagerApiController } from "./school-class-manager-api.controller";
import { SchoolClassManagerApiService } from "./school-class-manager-api.service";

@Module({
  imports: [SchoolClassManagerModule, OrganizationCustomizationModule, ClassMentorManagerModule, S3Module],
  providers: [SchoolClassManagerApiService],
  controllers: [SchoolClassManagerApiController],
})
export class SchoolClassManagerApiModule {}
