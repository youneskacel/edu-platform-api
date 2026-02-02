import { Module } from "@nestjs/common";

import { ClassModule } from "../../tenanted/class/class.module";
import { SchoolModule } from "../../tenanted/school/school.module";
import { SchoolContactModule } from "../../tenanted/school-contact/school-contact.module";
import { SchoolSettingModule } from "../../tenanted/school-setting/school-setting.module";
import { UserModule } from "../../tenanted/user/user.module";
import { SchoolMangerService } from "./school-manager.service";
import { ClassSettingModule } from "../../tenanted/class-setting/class-setting.module";

@Module({
  imports: [SchoolModule, ClassModule, UserModule, SchoolSettingModule, SchoolContactModule, ClassSettingModule],
  exports: [SchoolMangerService],
  providers: [SchoolMangerService],
})
export class SchoolMangerModule {}
