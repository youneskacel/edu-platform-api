import { Module } from "@nestjs/common";

import { SchoolModule } from "../../tenanted/school/school.module";
import { SchoolSocialModule } from "../../tenanted/school-social/school-social.module";
import { SchoolSocialManagerService } from "./school-social-manager.service";

@Module({
  imports: [SchoolModule, SchoolSocialModule],
  providers: [SchoolSocialManagerService],
  exports: [SchoolSocialManagerService],
})
export class SchoolSocialManagerModule {}
