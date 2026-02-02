import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { CourseRating } from "./course-rating.entity";

@Injectable()
export class CourseRatingService extends BaseService<CourseRating> {
  constructor(@Inject(CONNECTION) private connection: DataSource) {
    super(CourseRating, connection.getRepository(CourseRating));
  }
}
