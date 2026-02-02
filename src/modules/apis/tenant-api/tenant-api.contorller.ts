import { Body, Controller, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

import { Organization } from "../../core/organization/organization.entity";
import { OrganizationManagerService } from "../../managers/organization-manager/organization-manager.service";
import { CreateTenantDto } from "./dtos/create-tenant.dto";

@ApiTags("Tenant API (PUBLIC)")
@Controller("tenant")
export class TenantApiController {
  constructor(private orgService: OrganizationManagerService) {}
  @Post()
  async createTenant(@Body() dto: CreateTenantDto): Promise<Organization> {
    return this.orgService.createOrg(dto.name);
  }
}
