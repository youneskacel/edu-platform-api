import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { StudentInvitation } from "./student-invitation.entity";

@Injectable()
export class StudentInvitationService extends BaseService<StudentInvitation> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(StudentInvitation, connection.getRepository(StudentInvitation));
  }
}
