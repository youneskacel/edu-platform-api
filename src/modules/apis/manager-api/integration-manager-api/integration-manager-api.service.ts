import { Injectable } from "@nestjs/common";

import { IntegrationManagerService } from "../../../managers/content-integration-manager/content-integration-manager.service";
import { Integration } from "../../../tenanted/integration/integration.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { IntegrationSearchOptions } from "./dtos/content-integration-search-option.dto";
import { CreateIntegrationDto } from "./dtos/create-content-integration.dto";
import { UpdateIntegrationDto } from "./dtos/update-content-integration.dto";

@Injectable()
export class IntegrationManagerApiService {
  constructor(private integrationManagerService: IntegrationManagerService) {}

  async getContentIntegrationList(dto: IntegrationSearchOptions): Promise<PageDto<Integration>> {
    return this.integrationManagerService.getList(dto);
  }

  async getContentIntegration(id: string): Promise<Integration> {
    return this.integrationManagerService.getIntegration(id);
  }

  async createContentIntegration(dto: CreateIntegrationDto): Promise<Integration> {
    return this.integrationManagerService.create(dto);
  }

  async updateContentIntegration(id: string, dto: UpdateIntegrationDto): Promise<MessageDto> {
    this.integrationManagerService.udpate(id, dto);
    return new MessageDto("integration udpated");
  }

  async removeContentIntegration(id: string): Promise<MessageDto> {
    await this.integrationManagerService.remove(id);
    return new MessageDto("integration removed");
  }
}
