import { Injectable } from "@nestjs/common";

import { LessonContentManagerService } from "../../../managers/lesson-content-manager/lesson-content-manager.service";
import { LessonContent } from "../../../tenanted/lesson-content/lesson-content.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { CreateLessonContentDto } from "./dtos/create-content-lesson.dto";
import { UpdateLessonContentDto } from "./dtos/update-content-lesson.dto";

@Injectable()
export class LessonContentManagerApiService {
  constructor(private lessonContentManagerService: LessonContentManagerService) {}

  async getLessonContent(id: string): Promise<LessonContent[]> {
    return this.lessonContentManagerService.getLessonContent(id);
  }

  async getLessonContentById(id: string): Promise<LessonContent> {
    return this.lessonContentManagerService.getLessonContentById(id);
  }

  async createLessonContent(id: string, dto: CreateLessonContentDto): Promise<LessonContent> {
    return this.lessonContentManagerService.create(id, dto);
  }

  async updateLessonContent(id: string, content_id: string, dto: UpdateLessonContentDto): Promise<MessageDto> {
    await this.lessonContentManagerService.update(id, content_id, dto);
    return new MessageDto("Lesson udpated");
  }

  async removeLessonContent(id: string): Promise<MessageDto> {
    this.lessonContentManagerService.remove(id);
    return new MessageDto("Lesson removed");
  }
}
