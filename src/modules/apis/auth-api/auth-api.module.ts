import { Module } from "@nestjs/common";

import { AuthUserApiModule } from "./auth-user-api.module";
import { StudentAuthManagerModule } from "../../managers/student-auth-manager/student-auth-manager.module";

@Module({
  imports: [AuthUserApiModule, StudentAuthManagerModule],
})
export class AuthApiModule {}
