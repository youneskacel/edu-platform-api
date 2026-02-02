import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { ClassStudentPending } from "./class-student-pending.entity";

@Injectable()
export class ClassStudentPendingService extends BaseService<ClassStudentPending> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(ClassStudentPending, connection.getRepository(ClassStudentPending));
  }
}
