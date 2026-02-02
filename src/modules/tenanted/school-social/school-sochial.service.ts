import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { SchoolSocial } from "./school-social.entity";

@Injectable()
export class SchoolSocialService extends BaseService<SchoolSocial> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(SchoolSocial, connection.getRepository(SchoolSocial));
  }
}
