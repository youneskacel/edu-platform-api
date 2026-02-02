import { Module } from "@nestjs/common";

import { OrganizationApiModule } from "./organization-api/organization-api.module";
import { SchoolApiModule } from "./school-api/school-api.module";
import { UserApiModule } from "./user-api/user-api.module";

@Module({
  imports: [UserApiModule, SchoolApiModule, OrganizationApiModule],
})
export class AdminApiModule {}
