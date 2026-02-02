import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { Integration } from "../../../tenanted/integration/integration.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { IntegrationSearchOptions } from "./dtos/content-integration-search-option.dto";
import { CreateIntegrationDto } from "./dtos/create-content-integration.dto";
import { UpdateIntegrationDto } from "./dtos/update-content-integration.dto";
import { IntegrationManagerApiService } from "./integration-manager-api.service";

@ApiTags("Integrations API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/integration")
export class IntegrationManagerApiController {
  constructor(private integrationManagerApiService: IntegrationManagerApiService) {}
  @Get()
  async getContentIntegrationList(@Query() dto: IntegrationSearchOptions): Promise<PageDto<Integration>> {
    return this.integrationManagerApiService.getContentIntegrationList(dto);
  }

  @Get("/:id")
  async getContentIntegration(@Param("id", new ParseUUIDPipe()) id: string): Promise<Integration> {
    return this.integrationManagerApiService.getContentIntegration(id);
  }

  @Post()
  async createContentIntegration(@Body() dto: CreateIntegrationDto): Promise<Integration> {
    return this.integrationManagerApiService.createContentIntegration(dto);
  }

  @Patch("/:id")
  async updateContentIntegration(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateIntegrationDto
  ): Promise<MessageDto> {
    return this.integrationManagerApiService.updateContentIntegration(id, dto);
  }

  @Delete("/:id")
  async removeContentIntegration(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    return this.integrationManagerApiService.removeContentIntegration(id);
  }
}
