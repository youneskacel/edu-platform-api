import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { UserResetPassword } from "./user-reset-password.entity";

@Injectable()
export class UserResetPasswordService extends BaseService<UserResetPassword> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(UserResetPassword, connection.getRepository(UserResetPassword));
  }
}
