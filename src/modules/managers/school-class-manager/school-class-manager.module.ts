import { Module } from "@nestjs/common";

import { ClassModule } from "../../tenanted/class/class.module";
import { SchoolModule } from "../../tenanted/school/school.module";
import { CourseManagerModule } from "../course-manager/course-manager.module";
import { SchoolClassManagerService } from "./school-class-manager.service";
import { ClassSettingModule } from "../../tenanted/class-setting/class-setting.module";

@Module({
  imports: [SchoolModule, ClassModule, CourseManagerModule, ClassSettingModule],
  providers: [SchoolClassManagerService],
  exports: [SchoolClassManagerService],
})
export class SchoolClassManagerModule {}
