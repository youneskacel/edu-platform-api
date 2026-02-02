import { Module } from "@nestjs/common";

import { ClassModule } from "../../tenanted/class/class.module";
import { UserModule } from "../../tenanted/user/user.module";
import { ClassMentorManagerService } from "./class-mentor-manager.service";

@Module({
  imports: [ClassModule, UserModule],
  exports: [ClassMentorManagerService],
  providers: [ClassMentorManagerService],
})
export class ClassMentorManagerModule {}
