import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { OrganizationCustomization } from "./organization-customization.entity";
import { OrganizationCustomizationService } from "./organization-customization.service";

@Module({
  imports: [TypeOrmModule.forFeature([OrganizationCustomization])],
  providers: [OrganizationCustomizationService],
  exports: [OrganizationCustomizationService],
})
export class OrganizationCustomizationModule {}
