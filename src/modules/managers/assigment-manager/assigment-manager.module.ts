import { Module } from "@nestjs/common";

import { AssigmentModule } from "../../tenanted/assigment/assigment.module";
import { SchoolModule } from "../../tenanted/school/school.module";
import { AssigmentManagerService } from "./assigment-manager.service";
import { StudentModule } from "../../tenanted/student/student.module";
import { ClassModule } from "../../tenanted/class/class.module";
import { SkillModule } from "../../tenanted/skills/skill.module";

@Module({
  imports: [AssigmentModule, SchoolModule, ClassModule, StudentModule, SkillModule],
  providers: [AssigmentManagerService],
  exports: [AssigmentManagerService],
})
export class AssigmentManagerModule {}
