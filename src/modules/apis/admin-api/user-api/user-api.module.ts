import { Module } from "@nestjs/common";

import { S3Module } from "../../../../providers/s3/s3.module";
import { InvitationsMangerModule } from "../../../managers/invitations-manager/invitations-manager.module";
import { OrganizationMangerModule } from "../../../managers/organization-manager/organization-manager.module";
import { SchoolMangerModule } from "../../../managers/school-manager/school-manager.module";
import { UsersManagerModule } from "../../../managers/users-manager/users-manager.module";
import { OrganizationUserApiController } from "./user-api.controller";
import { UserApiService } from "./user-api.service";

@Module({
  imports: [InvitationsMangerModule, SchoolMangerModule, OrganizationMangerModule, UsersManagerModule, S3Module],
  providers: [UserApiService],
  controllers: [OrganizationUserApiController],
})
export class UserApiModule {}
