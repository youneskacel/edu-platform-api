import { Module } from "@nestjs/common";

import { ConfigurationModule } from "../../configurations/configuration.module";
import { StudentResetPassworModule } from "../../tenanted/student-reset-password/student-reset-password.module";
import { StudentResetPasswordManagerService } from "./student-reset-password-manager.service";

@Module({
  imports: [StudentResetPassworModule, ConfigurationModule],
  providers: [StudentResetPasswordManagerService],
  exports: [StudentResetPasswordManagerService],
})
export class StudentResetPasswordManagerModule {}
