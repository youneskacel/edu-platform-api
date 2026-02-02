import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { BaseService } from "../../utils/base/base.service";
import { OrganizationCustomization } from "./organization-customization.entity";

@Injectable()
export class OrganizationCustomizationService extends BaseService<OrganizationCustomization> {
  constructor(
    @InjectRepository(OrganizationCustomization)
    public repository: Repository<OrganizationCustomization>
  ) {
    super(OrganizationCustomization, repository);
  }
}
