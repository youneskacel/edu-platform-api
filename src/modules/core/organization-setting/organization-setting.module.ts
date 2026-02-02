import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { OrganizationSetting } from "./organization-setting.entity";
import { OrganizationSettingService } from "./organization-setting.service";

@Module({
  imports: [TypeOrmModule.forFeature([OrganizationSetting])],
  providers: [OrganizationSettingService],
  exports: [OrganizationSettingService],
})
export class OrganizationSettingModule {}
