import { Module } from "@nestjs/common";

import { PublicApiController } from "./public-api.controller";
import { SchoolPublicApiModule } from "./school-public-api/school-public-api.module";
import { TenantPublicApiModule } from "./tenant-public-api/tenant-public-api.module";
import { ClassPublicApiModule } from "./class-public-api/class-public-api.module";

@Module({
  imports: [TenantPublicApiModule, SchoolPublicApiModule, ClassPublicApiModule],
  controllers: [PublicApiController],
})
export class PublicApiModule {}
