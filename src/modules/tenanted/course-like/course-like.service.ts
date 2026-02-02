import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { CourseLike } from "./course-like.entity";

@Injectable()
export class CourseLikeService extends BaseService<CourseLike> {
  constructor(@Inject(CONNECTION) private connection: DataSource) {
    super(CourseLike, connection.getRepository(CourseLike));
  }
}
