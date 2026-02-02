import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { SchoolSocial } from "../../../tenanted/school-social/school-social.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { CreateSchoolSocialDto } from "./dtos/create-school-social.dto";
import { UpdateSchoolSocialDto } from "./dtos/update-school-social.dto";
import { SchoolSocialManagerApiService } from "./school-social-manager-api.service";

@ApiTags("School Socials API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/school/:school_id")
export class SchoolSocialManagerApiController {
  constructor(private schoolSocialManagerApiService: SchoolSocialManagerApiService) {}

  @Post("/social")
  async createSocialLink(
    @Param("school_id", new ParseUUIDPipe()) school_id: string,
    @Body() dto: CreateSchoolSocialDto
  ): Promise<SchoolSocial> {
    return this.schoolSocialManagerApiService.createSocialLink(school_id, dto);
  }

  @Delete("/social/:social_id")
  async deleteSocialLink(
    @Param("school_id", new ParseUUIDPipe()) school_id: string,
    @Param("social_id", new ParseUUIDPipe()) social_id: string
  ): Promise<MessageDto> {
    return this.schoolSocialManagerApiService.deleteSocialLink(school_id, social_id);
  }

  @Patch("/social/:social_id")
  async updateSocialLink(
    @Param("school_id", new ParseUUIDPipe()) school_id: string,
    @Param("social_id", new ParseUUIDPipe()) social_id: string,
    @Body() dto: UpdateSchoolSocialDto
  ): Promise<MessageDto> {
    return this.schoolSocialManagerApiService.updateSocialLink(school_id, social_id, dto);
  }
}
