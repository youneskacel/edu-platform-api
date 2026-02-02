import { Injectable, NestMiddleware, NotFoundException, RequestMethod } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

const ORGANIZATION_ID_HEADER_KEY = "x-org-id";
export const ROUTE_WITHOUT_ORG_ID = [
  "tenant",
  "auth/(.*)",
  "admin/org/list",
  { path: "admin/org", method: RequestMethod.POST },
];

export interface RequestWithOrg extends Request {
  org_id: string;
}

@Injectable()
export class OrganizationMiddleware implements NestMiddleware {
  use(request: RequestWithOrg, response: Response, next: NextFunction): void {
    const org_id = request.headers[ORGANIZATION_ID_HEADER_KEY];
    if (!org_id) {
      throw new NotFoundException(`header ${ORGANIZATION_ID_HEADER_KEY} must be present`);
    }
    // #TODO check user access to organization
    request.org_id = org_id as string;
    next();
  }
}
