import { Injectable } from "@nestjs/common";

import { CourseUnitLessonsManagerService } from "../../../managers/course-unit-lessons-manager/course-unit-lessons-manager.service";
import { CourseUnitManagerService } from "../../../managers/course-unit-manager/course-unit-manager.service";
import { CourseUnit } from "../../../tenanted/course-unit/course-unit.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { AddLessonToModuleDto } from "./dtos/add-lesson-to-module.dto";
import { CourseUnitSearchOptions } from "./dtos/course-unit-search-option.dto";
import { CreateCourseUnitDto } from "./dtos/create-course-unit.dto";
import { RemoveLessonFromModuleDto } from "./dtos/remove-lesson-from-module.dto";
import { UpdateCourseUnitDto } from "./dtos/update-course-unit.dto";

@Injectable()
export class CourseUnitManagerApiService {
  constructor(
    private courseUnitManagerService: CourseUnitManagerService,
    private courseUnitLessonMangerService: CourseUnitLessonsManagerService
  ) {}

  async getCourseUnitList(dto: CourseUnitSearchOptions): Promise<PageDto<CourseUnit>> {
    return this.courseUnitManagerService.getList(dto);
  }

  async getCourseUnit(id: string): Promise<CourseUnit> {
    return this.courseUnitManagerService.getCourseUnit(id);
  }

  async createCourseUnit(dto: CreateCourseUnitDto): Promise<CourseUnit> {
    return this.courseUnitManagerService.create(dto);
  }

  async updateCourseUnit(id: string, dto: UpdateCourseUnitDto): Promise<MessageDto> {
    this.courseUnitManagerService.update(id, dto);
    return new MessageDto("CourseUnit udpated");
  }

  async removeCourseUnit(id: string): Promise<MessageDto> {
    this.courseUnitManagerService.remove(id);
    return new MessageDto("CourseUnit removed");
  }

  async addLesson(id: string, dto: AddLessonToModuleDto): Promise<MessageDto> {
    await this.courseUnitLessonMangerService.addLessonToModule(id, dto);
    return new MessageDto("lesson added to class");
  }

  async removeLesson(id: string, dto: RemoveLessonFromModuleDto): Promise<MessageDto> {
    await this.courseUnitLessonMangerService.removeLessonFromModule(id, dto);
    return new MessageDto("lesson remod from class");
  }
}
