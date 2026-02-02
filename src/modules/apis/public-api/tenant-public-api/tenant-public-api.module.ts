import { Module } from "@nestjs/common";

import { OrganizationMangerModule } from "../../../managers/organization-manager/organization-manager.module";
import { TenantPublicApiController } from "./tenant-public-api.controller";

@Module({
  imports: [OrganizationMangerModule],
  controllers: [TenantPublicApiController],
})
export class TenantPublicApiModule {}
