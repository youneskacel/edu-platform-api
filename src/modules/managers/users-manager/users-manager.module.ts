import { Module } from "@nestjs/common";

import { AuthModule } from "../../auth/auth.module";
import { UserModule } from "../../tenanted/user/user.module";
import { UsersManagerService } from "./users-managers.service";
import { StudentModule } from "../../tenanted/student/student.module";

@Module({
  imports: [UserModule, StudentModule, AuthModule],
  providers: [UsersManagerService],
  exports: [UsersManagerService],
})
export class UsersManagerModule {}
