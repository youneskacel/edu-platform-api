import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { Invitation } from "./invitation.entity";

@Injectable()
export class InvitationService extends BaseService<Invitation> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(Invitation, connection.getRepository(Invitation));
  }
}
