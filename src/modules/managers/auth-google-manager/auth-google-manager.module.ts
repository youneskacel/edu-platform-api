import { Module } from "@nestjs/common";

import { S3Module } from "../../../providers/s3/s3.module";
import { AuthModule } from "../../auth/auth.module";
import { UserModule } from "../../tenanted/user/user.module";
import { AuthGoogleManagerService } from "./auth-google-manager.service";
import { ConfigurationModule } from "../../configurations/configuration.module";
import { GoogleAuthModule } from "../../../providers/google-auth/google-auth.module";
import { StudentModule } from "../../tenanted/student/student.module";

@Module({
  imports: [UserModule, AuthModule, S3Module, ConfigurationModule, GoogleAuthModule, StudentModule],
  providers: [AuthGoogleManagerService],
  exports: [AuthGoogleManagerService],
})
export class AuthGoogleManagerModule {}
