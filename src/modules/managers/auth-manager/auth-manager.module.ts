import { Module } from "@nestjs/common";

import { S3Module } from "../../../providers/s3/s3.module";
import { AuthModule } from "../../auth/auth.module";
import { UserModule } from "../../tenanted/user/user.module";
import { OrganizationMangerModule } from "../organization-manager/organization-manager.module";
import { SchoolClassManagerModule } from "../school-class-manager/school-class-manager.module";
import { SchoolMangerModule } from "../school-manager/school-manager.module";
import { UserResetPasswordManagerModule } from "../user-reset-password-manager/user-reset-password-manager.module";
import { UsersManagerModule } from "../users-manager/users-manager.module";
import { AuthManagerService } from "./auth-manager.service";

@Module({
  imports: [
    UserModule,
    AuthModule,
    UsersManagerModule,
    S3Module,
    SchoolMangerModule,
    UserResetPasswordManagerModule,
    OrganizationMangerModule,
    SchoolClassManagerModule,
  ],
  providers: [AuthManagerService],
  exports: [AuthManagerService],
})
export class AuthManagerModule {}
