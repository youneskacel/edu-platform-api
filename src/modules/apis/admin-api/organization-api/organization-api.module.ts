import { Module } from "@nestjs/common";

import { S3Module } from "../../../../providers/s3/s3.module";
import { OrganizationModule } from "../../../core/organization/organization.module";
import { OrganizationMangerModule } from "../../../managers/organization-manager/organization-manager.module";
import { OrganizationApiController } from "./organization-api.controller";
import { OrganizationApiService } from "./organization-api.service";

@Module({
  imports: [OrganizationMangerModule, OrganizationModule, S3Module],
  providers: [OrganizationApiService],
  controllers: [OrganizationApiController],
})
export class OrganizationApiModule {}
