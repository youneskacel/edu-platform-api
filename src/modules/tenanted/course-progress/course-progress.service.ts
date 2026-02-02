import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { CourseProgress } from "./course-progress.entity";

@Injectable()
export class CourseProgressService extends BaseService<CourseProgress> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(CourseProgress, connection.getRepository(CourseProgress));
  }
}
