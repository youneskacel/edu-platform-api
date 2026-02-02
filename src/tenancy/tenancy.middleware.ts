import { Injectable, NestMiddleware, NotFoundException } from "@nestjs/common";
import { NextFunction, Response } from "express";

import { RequestWithMeta } from "../modules/utils/interfaces/request-with-meta.interface";
import dataSource from "../providers/database/database.config";

const TENANT_HEADER = "x-tenant-id";

@Injectable()
export class TenancyMiddleware implements NestMiddleware {
  async use(request: RequestWithMeta, response: Response, next: NextFunction): Promise<void> {
    const header = request.headers[TENANT_HEADER] as string;
    const organization_name = header?.toString().toLowerCase() || undefined;
    if (!organization_name) throw new NotFoundException("provide tenant name");

    if (!dataSource.isInitialized) {
      await dataSource.initialize();
    }

    const organization = (await dataSource.query(`SELECT id FROM organizations WHERE name='${organization_name}'`))[0];
    if (!organization) {
      throw new NotFoundException(`Tenant ${organization_name} doesn't exist`);
    }

    request.org_id = organization.id;
    request.org_name = organization_name;
    next();
  }
}
