import { Injectable } from "@nestjs/common";

import { CourseUnitManagerService } from "../../../managers/course-unit-manager/course-unit-manager.service";
import { CourseUnit } from "../../../tenanted/course-unit/course-unit.entity";

@Injectable()
export class StudentModulesApiService {
  constructor(private courseUnitManagerModule: CourseUnitManagerService) {}

  async getModule(id: string): Promise<CourseUnit> {
    return this.courseUnitManagerModule.getCourseUnit(id, { lessons: true });
  }
}
