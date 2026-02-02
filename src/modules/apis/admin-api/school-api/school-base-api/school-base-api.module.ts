import { Module } from "@nestjs/common";

import { OrganizationMangerModule } from "../../../../managers/organization-manager/organization-manager.module";
import { SchoolMangerModule } from "../../../../managers/school-manager/school-manager.module";
import { SchoolBaseApiController } from "./school-base-api.controller";
import { SchoolBaseApiService } from "./school-base-api.service";

@Module({
  imports: [SchoolMangerModule, OrganizationMangerModule],
  providers: [SchoolBaseApiService],
  controllers: [SchoolBaseApiController],
})
export class SchoolBaseApiModule {}
