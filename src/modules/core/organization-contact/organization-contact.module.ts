import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { OrganizationContact } from "./organization-contact.entity";
import { OrganizationContactService } from "./organization-contact.service";

@Module({
  imports: [TypeOrmModule.forFeature([OrganizationContact])],
  providers: [OrganizationContactService],
  exports: [OrganizationContactService],
})
export class OrganizationContactModule {}
