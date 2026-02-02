import { Injectable, NotFoundException } from "@nestjs/common";

import { AddLessonToModuleDto } from "../../apis/manager-api/course-unit-manager-api/dtos/add-lesson-to-module.dto";
import { RemoveLessonFromModuleDto } from "../../apis/manager-api/course-unit-manager-api/dtos/remove-lesson-from-module.dto";
import { CourseUnitService } from "../../tenanted/course-unit/course-unit.service";
import { LessonService } from "../../tenanted/lesson/lesson.service";

@Injectable()
export class CourseUnitLessonsManagerService {
  constructor(private courseUnitService: CourseUnitService, private lessonService: LessonService) {}

  async addLessonToModule(id: string, dto: AddLessonToModuleDto): Promise<void> {
    const unit = await this.courseUnitService.findOne({
      where: { id },
      relations: { lessons: true },
    });
    if (!unit) throw new NotFoundException("module doesn't exits");

    const lesson = await this.lessonService.findOne({
      where: { id: dto.lesson_id },
    });
    if (!lesson) throw new NotFoundException("lesson doesn't exits");

    unit.lessons.push(lesson);
    await this.courseUnitService.repository.save(unit);
  }

  async removeLessonFromModule(id: string, dto: RemoveLessonFromModuleDto): Promise<void> {
    const unit = await this.courseUnitService.findOne({
      where: { id },
      relations: { lessons: true },
    });
    if (!unit) throw new NotFoundException("module doesn't exits");

    unit.lessons = unit.lessons.filter((l) => l.id !== dto.lesson_id);
    await this.courseUnitService.repository.save(unit);
  }
}
