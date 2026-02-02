import { Module } from "@nestjs/common";

import { OrganizationMangerModule } from "../../managers/organization-manager/organization-manager.module";
import { TenantApiController } from "./tenant-api.contorller";

@Module({
  imports: [OrganizationMangerModule],
  controllers: [TenantApiController],
})
export class TenantApiModule {}
