import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { CreateSkillDto } from "../../apis/manager-api/skill-manager-api/dtos/create-skill.dto";
import { SkillSearchOptions } from "../../apis/manager-api/skill-manager-api/dtos/skill-search-option.dto";
import { UpdateSkillDto } from "../../apis/manager-api/skill-manager-api/dtos/update-skill.dto";
import { Skill } from "../../tenanted/skills/skill.entity";
import { SkillService } from "../../tenanted/skills/skill.service";
import { PageDto } from "../../utils/dtos/page.dto";

@Injectable()
export class SkillManagerService {
  constructor(private skillService: SkillService) {}

  async getList(dto: SkillSearchOptions): Promise<PageDto<Skill>> {
    return this.skillService.getList(dto);
  }

  async getById(id: string): Promise<Skill> {
    const skill = this.skillService.findOne({ where: { id } });
    if (!skill) throw new NotFoundException("skill doesn't exist");
    return skill;
  }

  async create(dto: CreateSkillDto): Promise<Skill> {
    const skill = await this.skillService.findOne({ where: { name: dto.name } });
    if (skill) throw new ConflictException(`skill ${dto.name} already exist`);
    return this.skillService.create(dto);
  }

  async update(id: string, dto: UpdateSkillDto): Promise<void> {
    await this.getById(id);
    await this.skillService.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    await this.getById(id);
    await this.skillService.remove(id);
  }
}
