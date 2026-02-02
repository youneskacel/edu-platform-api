import { Module } from "@nestjs/common";

import { SkillModule } from "../../tenanted/skills/skill.module";
import { SkillManagerService } from "./skill-manager.service";

@Module({
  imports: [SkillModule],
  providers: [SkillManagerService],
  exports: [SkillManagerService],
})
export class SkillManagerModule {}
