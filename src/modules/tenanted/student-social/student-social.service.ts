import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { StudentSocial } from "./student-social.entity";

@Injectable()
export class StudentSocialService extends BaseService<StudentSocial> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(StudentSocial, connection.getRepository(StudentSocial));
  }
}
