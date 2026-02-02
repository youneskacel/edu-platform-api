import { Injectable, NotFoundException } from "@nestjs/common";

import { IntegrationSearchOptions } from "../../apis/manager-api/integration-manager-api/dtos/content-integration-search-option.dto";
import { CreateIntegrationDto } from "../../apis/manager-api/integration-manager-api/dtos/create-content-integration.dto";
import { UpdateIntegrationDto } from "../../apis/manager-api/integration-manager-api/dtos/update-content-integration.dto";
import { Integration } from "../../tenanted/integration/integration.entity";
import { IntegrationService } from "../../tenanted/integration/integration.service";
import { PageDto } from "../../utils/dtos/page.dto";

@Injectable()
export class IntegrationManagerService {
  constructor(private integrationService: IntegrationService) {}

  async getList(dto: IntegrationSearchOptions): Promise<PageDto<Integration>> {
    return this.integrationService.getList(dto);
  }

  async getIntegration(id: string): Promise<Integration> {
    const integration = await this.integrationService.findOne({ where: { id } });
    if (!integration) throw new NotFoundException("integration doesn't exist");
    return integration;
  }

  async create(dto: CreateIntegrationDto): Promise<Integration> {
    return this.integrationService.create(dto);
  }

  async udpate(id: string, dto: UpdateIntegrationDto): Promise<void> {
    await this.getIntegration(id);
    await this.integrationService.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    await this.integrationService.remove(id);
  }
}
