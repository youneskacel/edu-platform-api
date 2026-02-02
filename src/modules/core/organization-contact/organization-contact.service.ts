import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { BaseService } from "../../utils/base/base.service";
import { OrganizationContact } from "./organization-contact.entity";

@Injectable()
export class OrganizationContactService extends BaseService<OrganizationContact> {
  constructor(
    @InjectRepository(OrganizationContact)
    public repository: Repository<OrganizationContact>
  ) {
    super(OrganizationContact, repository);
  }
}
