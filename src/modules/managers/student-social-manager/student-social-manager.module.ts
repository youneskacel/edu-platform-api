import { Module } from "@nestjs/common";

import { StudentModule } from "../../tenanted/student/student.module";
import { StudentSocialModule } from "../../tenanted/student-social/student-social.module";
import { StudentSocialManagerService } from "./student-social-manager.service";

@Module({
  imports: [StudentModule, StudentSocialModule],
  providers: [StudentSocialManagerService],
  exports: [StudentSocialManagerService],
})
export class StudentSocialManagerModule {}
