import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { SchoolContact } from "./school-contact.entity";

@Injectable()
export class SchoolContactService extends BaseService<SchoolContact> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(SchoolContact, connection.getRepository(SchoolContact));
  }
}
