import { Injectable, NotFoundException } from "@nestjs/common";
import { FindOptionsRelations } from "typeorm";

import { CreateLessonContentDto } from "../../apis/manager-api/lesson-content-manager-api/dtos/create-content-lesson.dto";
import { UpdateLessonContentDto } from "../../apis/manager-api/lesson-content-manager-api/dtos/update-content-lesson.dto";
import { LessonService } from "../../tenanted/lesson/lesson.service";
import { LessonContent } from "../../tenanted/lesson-content/lesson-content.entity";
import { LessonContentService } from "../../tenanted/lesson-content/lesson-content.service";

@Injectable()
export class LessonContentManagerService {
  constructor(private lessonService: LessonService, private lessonContentService: LessonContentService) {}
  async getLessonContent(id: string): Promise<LessonContent[]> {
    const lesson = await this.lessonService.findOne({
      where: { id },
      relations: {
        contents: true,
      },
    });
    if (!lesson) throw new NotFoundException("lesson doesn't exist");
    return lesson.contents;
  }

  async getChalange(id: string): Promise<LessonContent> {
    const chalange = await this.lessonContentService.findOne({
      where: { id },
      relations: { validations: true },
    });
    if (!chalange) throw new NotFoundException("content doesn't exist");
    if (!chalange.validations.length) throw new NotFoundException("content doesn't not chalange");

    return chalange;
  }

  async getLessonContentById(id: string, relations?: FindOptionsRelations<LessonContent>): Promise<LessonContent> {
    const content = await this.lessonContentService.findOne({
      where: { id },
      relations,
    });
    if (!content) throw new NotFoundException("content doesn't exist");
    return content;
  }

  async create(id: string, dto: CreateLessonContentDto): Promise<LessonContent> {
    const lesson = await this.lessonService.findOne({
      where: { id },
      relations: { contents: true },
    });
    if (!lesson) throw new NotFoundException("lesson doesn't exist");
    const content = await this.lessonContentService.create(dto);
    lesson.contents.push(content);
    this.lessonService.repository.save(lesson);
    return content;
  }

  async update(id: string, content_id: string, dto: UpdateLessonContentDto): Promise<void> {
    const content = await this.lessonContentService.findOne({ where: { lesson: { id }, id: content_id } });
    if (!content) throw new NotFoundException("content doesn't exist");
    this.lessonContentService.update(content.id, dto);
  }

  async remove(id: string): Promise<void> {
    this.lessonContentService.remove(id);
  }
}
