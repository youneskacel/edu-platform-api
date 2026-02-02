import { Controller, Get, Request } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

import { Organization } from "../../../core/organization/organization.entity";
import { OrganizationManagerService } from "../../../managers/organization-manager/organization-manager.service";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";

@ApiTags("Tenant API (PUBLIC)")
@Controller("tenant")
export class TenantPublicApiController {
  constructor(private orgService: OrganizationManagerService) {}
  @Get()
  async getTenant(@Request() request: RequestWithMeta): Promise<Organization> {
    return this.orgService.getOrganization(request.org_id, {
      customization: true,
      setting: true,
      contact: true,
    });
  }
}
