import { Injectable, NotFoundException } from "@nestjs/common";
import { FindOptionsRelations } from "typeorm";

import { CourseUnitSearchOptions } from "../../apis/manager-api/course-unit-manager-api/dtos/course-unit-search-option.dto";
import { CreateCourseUnitDto } from "../../apis/manager-api/course-unit-manager-api/dtos/create-course-unit.dto";
import { UpdateCourseUnitDto } from "../../apis/manager-api/course-unit-manager-api/dtos/update-course-unit.dto";
import { CourseUnit } from "../../tenanted/course-unit/course-unit.entity";
import { CourseUnitService } from "../../tenanted/course-unit/course-unit.service";
import { PageDto } from "../../utils/dtos/page.dto";

@Injectable()
export class CourseUnitManagerService {
  constructor(private courseUnitService: CourseUnitService) {}

  async getList(dto: CourseUnitSearchOptions): Promise<PageDto<CourseUnit>> {
    return this.courseUnitService.getList(dto);
  }

  async getCourseUnit(id: string, relations?: FindOptionsRelations<CourseUnit>): Promise<CourseUnit> {
    const unit = await this.courseUnitService.findOne({
      where: { id, active: true, lessons: { active: true } },
      relations,
    });
    if (!unit) throw new NotFoundException("module doesn't exits");
    return unit;
  }

  async create(dto: CreateCourseUnitDto): Promise<CourseUnit> {
    return this.courseUnitService.create(dto);
  }

  async update(id: string, dto: UpdateCourseUnitDto): Promise<void> {
    const unit = await this.courseUnitService.findOne({ where: { id } });
    if (!unit) throw new NotFoundException("module doesn't exist");
    this.courseUnitService.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    this.courseUnitService.remove(id);
  }
}
