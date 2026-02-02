import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { LessonContentValidator } from "./lesson-content-validator.entity";

@Injectable()
export class LessonContentValidatorService extends BaseService<LessonContentValidator> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(LessonContentValidator, connection.getRepository(LessonContentValidator));
  }
}
