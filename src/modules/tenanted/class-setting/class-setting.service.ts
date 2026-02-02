import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { ClassSetting } from "./class-setting.entity";

@Injectable()
export class ClassSettingService extends BaseService<ClassSetting> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(ClassSetting, connection.getRepository(ClassSetting));
  }
}
