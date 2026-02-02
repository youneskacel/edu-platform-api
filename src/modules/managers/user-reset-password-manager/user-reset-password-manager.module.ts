import { Module } from "@nestjs/common";

import { ConfigurationModule } from "../../configurations/configuration.module";
import { UserResetPassworModule } from "../../tenanted/user-reset-password/user-reset-password.module";
import { UserResetPasswordManagerService } from "./user-reset-password-manager.service";

@Module({
  imports: [UserResetPassworModule, ConfigurationModule],
  providers: [UserResetPasswordManagerService],
  exports: [UserResetPasswordManagerService],
})
export class UserResetPasswordManagerModule {}
