import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Patch,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiHeader,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiTags,
} from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { Organization } from "../../../core/organization/organization.entity";
import { OrganizationContact } from "../../../core/organization-contact/organization-contact.entity";
import { OrganizationCustomization } from "../../../core/organization-customization/organization-customization.entity";
import { OrganizationSetting } from "../../../core/organization-setting/organization-setting.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../../utils/dtos/page-option.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { ParseImagePipe } from "../../../utils/parser/parse-image.pipe";
import { FILE_SCHEMA } from "../../../utils/swagger/file-schema.swagger";
import { UpdateOrganizationDto } from "./dtos/update-organization.dto";
import { UpdateOrgContactDto } from "./dtos/update-organization-contact.dto";
import { UpdateOrgCustomDto } from "./dtos/update-organization-customization.dto";
import { UpdateOrgSettingDto } from "./dtos/update-organization-setting.dto";
import { OrganizationApiService } from "./organization-api.service";

@ApiTags("Organization API (Admin)")
@ApiHeader({ name: "x-tenant-id" })
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("admin/org")
export class OrganizationApiController {
  constructor(private orgApiService: OrganizationApiService) {}

  @Get("")
  @ApiBearerAuth()
  @ApiOkResponse({ type: Organization })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async getOrganization(@Req() request: RequestWithMeta): Promise<Organization> {
    return this.orgApiService.getOrganization(request.org_id);
  }

  @Patch("")
  @ApiBearerAuth()
  @ApiOkResponse({ type: Organization })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async update(@Body() dto: UpdateOrganizationDto, @Req() request: RequestWithMeta): Promise<MessageDto> {
    return this.orgApiService.updateOrganization(dto, request.org_id);
  }

  @Patch("/avatar")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async uploadAvatar(
    @UploadedFile(new ParseImagePipe(200_000))
    file: Express.Multer.File,
    @Req() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.orgApiService.updateAvatar(request.org_id, file);
  }

  @Patch("/cover")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async uploadCover(
    @UploadedFile(new ParseImagePipe(1_000_000))
    file: Express.Multer.File,
    @Req() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.orgApiService.updateCover(request.org_id, file);
  }

  @Get("/list")
  @ApiBearerAuth()
  @ApiOkResponse({ type: Organization, isArray: true })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async getOrganizationList(@Query() pageOptionsDto: PageOptionsDto): Promise<PageDto<Organization>> {
    return this.orgApiService.getOrganizationList(pageOptionsDto);
  }

  @Get("/custom")
  @ApiBearerAuth()
  @ApiOkResponse({ type: OrganizationCustomization })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async getOrgCustomization(@Req() request: RequestWithMeta): Promise<OrganizationCustomization> {
    return this.orgApiService.getOrgCustomization(request.org_id);
  }

  @Patch("/custom")
  @ApiBearerAuth()
  @ApiOkResponse({ type: undefined })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async updateOrgCustomization(@Req() request: RequestWithMeta, @Body() dto: UpdateOrgCustomDto): Promise<MessageDto> {
    return this.orgApiService.updateOrgCustomization(request.org_id, dto);
  }

  @Get("/setting")
  @ApiBearerAuth()
  @ApiOkResponse({ type: OrganizationCustomization })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async getOrgSetting(@Req() request: RequestWithMeta): Promise<OrganizationSetting> {
    return this.orgApiService.getOrgSetting(request.org_id);
  }

  @Patch("/setting")
  @ApiBearerAuth()
  @ApiOkResponse({ type: undefined })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async updateOrgSetting(@Req() request: RequestWithMeta, @Body() dto: UpdateOrgSettingDto): Promise<MessageDto> {
    return this.orgApiService.updateOrgSetting(request.org_id, dto);
  }

  @Get("/contact")
  @ApiBearerAuth()
  @ApiOkResponse({ type: OrganizationContact })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async getOrgContact(@Req() request: RequestWithMeta): Promise<OrganizationContact> {
    return this.orgApiService.getOrgContact(request.org_id);
  }

  @Patch("/contact")
  @ApiBearerAuth()
  @ApiOkResponse({ type: undefined })
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async updateOrgContact(@Req() request: RequestWithMeta, @Body() dto: UpdateOrgContactDto): Promise<MessageDto> {
    return this.orgApiService.updateOrgContact(request.org_id, dto);
  }
}
