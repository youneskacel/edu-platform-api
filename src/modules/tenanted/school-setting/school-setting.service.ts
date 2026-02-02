import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { SchoolSetting } from "./school-setting.entity";

@Injectable()
export class SchoolSettingService extends BaseService<SchoolSetting> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(SchoolSetting, connection.getRepository(SchoolSetting));
  }
}
