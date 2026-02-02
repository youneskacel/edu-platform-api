import { Injectable, NotFoundException } from "@nestjs/common";
import { FindOptionsRelations } from "typeorm";

import { CreateLessonDto } from "../../apis/manager-api/lesson-manager-api/dtos/create-lesson.dto";
import { LessonSearchOptions } from "../../apis/manager-api/lesson-manager-api/dtos/lesson-search-option.dto";
import { UpdateLessonDto } from "../../apis/manager-api/lesson-manager-api/dtos/update-lesson.dto";
import { Integration } from "../../tenanted/integration/integration.entity";
import { Lesson } from "../../tenanted/lesson/lesson.entity";
import { LessonService } from "../../tenanted/lesson/lesson.service";
import { Skill } from "../../tenanted/skills/skill.entity";
import { PageDto } from "../../utils/dtos/page.dto";

@Injectable()
export class LessonManagerService {
  constructor(private lessonService: LessonService) {}

  async getList(dto: LessonSearchOptions): Promise<PageDto<Lesson>> {
    return this.lessonService.getList(dto);
  }

  async getLesson(id: string, relations?: FindOptionsRelations<Lesson>): Promise<Lesson> {
    const lesson = await this.lessonService.findOne({
      where: { id },
      relations,
    });
    if (!lesson) throw new NotFoundException("lesson doesn't exist");
    return lesson;
  }

  async create(dto: CreateLessonDto): Promise<Lesson> {
    return this.lessonService.create({
      ...dto,
    });
  }

  async update(id: string, dto: UpdateLessonDto): Promise<void> {
    const unit = await this.lessonService.findOne({ where: { id } });
    if (!unit) throw new NotFoundException("module doesn't exist");
    this.lessonService.update(id, dto);
  }

  async addIntegration(id: string, integration: Integration): Promise<void> {
    const content = await this.getLesson(id, { integrations: true });
    content.integrations.push(integration);
    await this.lessonService.repository.save(content);
  }

  async removeIntegration(id: string, integration_id: string): Promise<void> {
    const content = await this.getLesson(id, { integrations: true });
    content.integrations = content.integrations.filter((integrations) => integrations.id !== integration_id);
    await this.lessonService.repository.save(content);
  }

  async addSkill(id: string, skill: Skill): Promise<void> {
    const content = await this.getLesson(id, { skills: true });
    content.skills.push(skill);
    await this.lessonService.repository.save(content);
  }

  async removeSkill(id: string, skill_id: string): Promise<void> {
    const content = await this.getLesson(id, { skills: true });
    content.skills = content.skills.filter((skill) => skill.id !== skill_id);
    await this.lessonService.repository.save(content);
  }

  async remove(id: string): Promise<void> {
    this.lessonService.remove(id);
  }
}
