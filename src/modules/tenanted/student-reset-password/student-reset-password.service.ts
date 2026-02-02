import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { StudentResetPassword } from "./student-reset-password.entity";

@Injectable()
export class StudentResetPasswordService extends BaseService<StudentResetPassword> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(StudentResetPassword, connection.getRepository(StudentResetPassword));
  }
}
