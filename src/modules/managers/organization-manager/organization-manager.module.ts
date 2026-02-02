import { Module } from "@nestjs/common";

import { OrganizationModule } from "../../core/organization/organization.module";
import { OrganizationContactModule } from "../../core/organization-contact/organization-contact.module";
import { OrganizationCustomizationModule } from "../../core/organization-customization/organization-customization.module";
import { OrganizationSettingModule } from "../../core/organization-setting/organization-setting.module";
import { OrganizationManagerService } from "./organization-manager.service";

@Module({
  imports: [OrganizationModule, OrganizationContactModule, OrganizationCustomizationModule, OrganizationSettingModule],
  providers: [OrganizationManagerService],
  exports: [OrganizationManagerService],
})
export class OrganizationMangerModule {}
