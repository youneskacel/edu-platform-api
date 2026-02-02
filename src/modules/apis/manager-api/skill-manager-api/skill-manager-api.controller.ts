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
import { SkillManagerService } from "../../../managers/skill-manager/skill-manager.service";
import { Skill } from "../../../tenanted/skills/skill.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { CreateSkillDto } from "./dtos/create-skill.dto";
import { SkillSearchOptions } from "./dtos/skill-search-option.dto";
import { UpdateSkillDto } from "./dtos/update-skill.dto";

@ApiTags("Skills API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/skill")
export class SkillManagerApiController {
  constructor(private skillManagerApiService: SkillManagerService) {}
  @Get()
  async getSkillList(@Query() dto: SkillSearchOptions): Promise<PageDto<Skill>> {
    return this.skillManagerApiService.getList(dto);
  }

  @Get("/:id")
  async getSkill(@Param("id", new ParseUUIDPipe()) id: string): Promise<Skill> {
    return this.skillManagerApiService.getById(id);
  }

  @Post()
  async createSkill(@Body() dto: CreateSkillDto): Promise<Skill> {
    return this.skillManagerApiService.create(dto);
  }

  @Patch("/:id")
  async updateSkill(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: UpdateSkillDto): Promise<MessageDto> {
    await this.skillManagerApiService.update(id, dto);
    return new MessageDto("skill udpated");
  }

  @Delete("/:id")
  async removeSkill(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    await this.skillManagerApiService.remove(id);
    return new MessageDto("skill removed");
  }
}
