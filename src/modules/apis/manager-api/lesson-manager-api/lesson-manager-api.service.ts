import { Injectable } from "@nestjs/common";

import { IntegrationManagerService } from "../../../managers/content-integration-manager/content-integration-manager.service";
import { LessonManagerService } from "../../../managers/lesson-manager/lesson-manager.service";
import { SkillManagerService } from "../../../managers/skill-manager/skill-manager.service";
import { Integration } from "../../../tenanted/integration/integration.entity";
import { Lesson } from "../../../tenanted/lesson/lesson.entity";
import { Skill } from "../../../tenanted/skills/skill.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { AddIntegrationDto } from "./dtos/add-integration.dto";
import { AddSkillDto } from "./dtos/add-skill.dto";
import { CreateLessonDto } from "./dtos/create-lesson.dto";
import { LessonSearchOptions } from "./dtos/lesson-search-option.dto";
import { RemoveIntegrationDto } from "./dtos/remove-integration.dto";
import { RemoveSkillDto } from "./dtos/remove-skill.dto";
import { UpdateLessonDto } from "./dtos/update-lesson.dto";

@Injectable()
export class LessonManagerApiService {
  constructor(
    private lessonManagerService: LessonManagerService,
    private skillManagerService: SkillManagerService,
    private integrationManagerService: IntegrationManagerService
  ) {}

  async getLessonList(dto: LessonSearchOptions): Promise<PageDto<Lesson>> {
    return this.lessonManagerService.getList(dto);
  }

  async getLesson(id: string): Promise<Lesson> {
    return this.lessonManagerService.getLesson(id);
  }

  async createLesson(dto: CreateLessonDto): Promise<Lesson> {
    return this.lessonManagerService.create(dto);
  }

  async updateLesson(id: string, dto: UpdateLessonDto): Promise<MessageDto> {
    this.lessonManagerService.update(id, dto);
    return new MessageDto("Lesson udpated");
  }

  async removeLesson(id: string): Promise<MessageDto> {
    this.lessonManagerService.remove(id);
    return new MessageDto("Lesson removed");
  }

  async getIntegrations(content_id: string): Promise<Integration[]> {
    const content = await this.lessonManagerService.getLesson(content_id, { integrations: true });
    return content.integrations;
  }

  async addIntegration(content_id: string, dto: AddIntegrationDto): Promise<MessageDto> {
    const integration = await this.integrationManagerService.getIntegration(dto.integration_id);
    await this.lessonManagerService.addIntegration(content_id, integration);
    return new MessageDto("integration added");
  }

  async removeIntegration(content_id: string, dto: RemoveIntegrationDto): Promise<MessageDto> {
    await this.lessonManagerService.removeIntegration(content_id, dto.integration_id);
    return new MessageDto("integration removed");
  }

  async getSkills(lesson_id: string): Promise<Skill[]> {
    const content = await this.lessonManagerService.getLesson(lesson_id, { skills: true });
    return content.skills;
  }

  async addSkill(lesson_id: string, dto: AddSkillDto): Promise<MessageDto> {
    const skill = await this.skillManagerService.getById(dto.skill_id);
    await this.lessonManagerService.addSkill(lesson_id, skill);
    return new MessageDto("integration added");
  }

  async removeSkill(lesson_id: string, dto: RemoveSkillDto): Promise<MessageDto> {
    await this.lessonManagerService.removeSkill(lesson_id, dto.skill_id);
    return new MessageDto("integration removed");
  }
}
