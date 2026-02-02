import { Injectable, NotFoundException } from "@nestjs/common";

import { AddModuleToCourseDto } from "../../apis/manager-api/course-manager-api/dtos/add-module-to-course.dto";
import { RemoveModuleFromCourseDto } from "../../apis/manager-api/course-manager-api/dtos/remove-module-from-course.dto";
import { CourseService } from "../../tenanted/course/course.service";
import { CourseUnitService } from "../../tenanted/course-unit/course-unit.service";

@Injectable()
export class CourseCourseUnitManagerService {
  constructor(private courseUnitService: CourseUnitService, private courseService: CourseService) {}

  async addUnitToCourse(id: string, dto: AddModuleToCourseDto): Promise<void> {
    const course = await this.courseService.findOne({
      where: { id },
      relations: { units: true },
    });
    if (!course) throw new NotFoundException("course doesn't exits");

    const unit = await this.courseUnitService.findOne({
      where: { id: dto.unit_id },
    });
    if (!unit) throw new NotFoundException("module doesn't exits");

    course.units.push(unit);
    await this.courseService.repository.save(course);
  }

  async removeUnitFromCourse(id: string, dto: RemoveModuleFromCourseDto): Promise<void> {
    const course = await this.courseService.findOne({
      where: { id },
      relations: { units: true },
    });
    if (!course) throw new NotFoundException("course doesn't exits");

    course.units = course.units.filter((l) => l.id !== dto.unit_id);
    await this.courseService.repository.save(course);
  }
}
