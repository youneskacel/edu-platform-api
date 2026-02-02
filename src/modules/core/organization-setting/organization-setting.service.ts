import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { BaseService } from "../../utils/base/base.service";
import { OrganizationSetting } from "./organization-setting.entity";

@Injectable()
export class OrganizationSettingService extends BaseService<OrganizationSetting> {
  constructor(
    @InjectRepository(OrganizationSetting)
    public repository: Repository<OrganizationSetting>
  ) {
    super(OrganizationSetting, repository);
  }
}
