import { Module } from "@nestjs/common";

import { AuthModule } from "../../auth/auth.module";
import { AuthManagerModule } from "../../managers/auth-manager/auth-manager.module";
import { AuthUserApiController } from "./auth-user-api.controller";
import { StudentAuthManagerModule } from "../../managers/student-auth-manager/student-auth-manager.module";
import { AuthGoogleManagerModule } from "../../managers/auth-google-manager/auth-google-manager.module";

@Module({
  imports: [AuthModule, AuthManagerModule, StudentAuthManagerModule, AuthGoogleManagerModule],
  controllers: [AuthUserApiController],
})
export class AuthUserApiModule {}
