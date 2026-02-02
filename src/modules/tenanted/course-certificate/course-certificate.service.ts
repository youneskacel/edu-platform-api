import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { CourseCertificate } from "./course-certificate.entity";

@Injectable()
export class CourseCertificateService extends BaseService<CourseCertificate> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(CourseCertificate, connection.getRepository(CourseCertificate));
  }
}
