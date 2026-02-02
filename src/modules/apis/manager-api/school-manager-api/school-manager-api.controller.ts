import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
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
  ApiTags,
} from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { SchoolMangerService } from "../../../managers/school-manager/school-manager.service";
import { School } from "../../../tenanted/school/school.entity";
import { SchoolContact } from "../../../tenanted/school-contact/school-contact.entity";
import { SchoolSetting } from "../../../tenanted/school-setting/school-setting.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { SchoolStatistic } from "../../../utils/interfaces/school-statistic.dto";
import { ParseImagePipe } from "../../../utils/parser/parse-image.pipe";
import { FILE_SCHEMA } from "../../../utils/swagger/file-schema.swagger";
import { SearchSchoolPageOption } from "./dtos/search-school-page-option.dto";
import { UpdateSchoolDto } from "./dtos/update-school.dto";
import { UpdateSchoolContactDto } from "./dtos/update-school-contact.dto";
import { UpdateSchoolSettingDto } from "./dtos/update-school-setting.dto";
import { SchoolManagerApiService } from "./school-manager-api.service";

@ApiTags("School API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/school")
export class SchoolManagerApiController {
  constructor(
    private schoolManagerService: SchoolMangerService,
    private schoolManagerApiService: SchoolManagerApiService
  ) {}

  @Patch("/:id/avatar")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async uploadAvatar(
    @UploadedFile(new ParseImagePipe(200_000))
    file: Express.Multer.File,
    @Param("id", new ParseUUIDPipe()) id: string,
    @Req() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.schoolManagerApiService.updateAvatar(id, file, request.org_id);
  }

  @Patch("/:id/cover")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async uploadCover(
    @UploadedFile(new ParseImagePipe(1_000_000))
    file: Express.Multer.File,
    @Param("id", new ParseUUIDPipe()) id: string,
    @Req() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.schoolManagerApiService.updateCover(id, file, request.org_id);
  }

  @Get()
  async mySchools(@Query() dto: SearchSchoolPageOption, @Req() request: RequestWithMeta): Promise<PageDto<School>> {
    return this.schoolManagerService.getMySchools(dto, request.user.id);
  }

  @Get("/:school_id")
  async getSchool(@Param("school_id", new ParseUUIDPipe()) school_id: string): Promise<School & SchoolStatistic> {
    return this.schoolManagerService.getSchool(school_id);
  }

  @Get("/:school_id/contact")
  async getContact(@Param("school_id", new ParseUUIDPipe()) school_id: string): Promise<SchoolContact> {
    return this.schoolManagerService.getContact(school_id);
  }

  @Get("/:school_id/setting")
  async getSetting(@Param("school_id", new ParseUUIDPipe()) school_id: string): Promise<SchoolSetting> {
    return this.schoolManagerService.getSetting(school_id);
  }

  @Patch("/:school_id")
  async updateSchool(
    @Param("school_id", new ParseUUIDPipe()) school_id: string,
    @Body() dto: UpdateSchoolDto
  ): Promise<MessageDto> {
    return this.schoolManagerService.updateSchool(school_id, dto);
  }

  @Patch("/:school_id/setting")
  async updateSetting(
    @Param("school_id", new ParseUUIDPipe()) school_id: string,
    @Body() dto: UpdateSchoolSettingDto
  ): Promise<MessageDto> {
    return this.schoolManagerService.updateSetting(school_id, dto);
  }

  @Patch("/:school_id/contact")
  async updateContacts(
    @Param("school_id", new ParseUUIDPipe()) school_id: string,
    @Body() dto: UpdateSchoolContactDto
  ): Promise<MessageDto> {
    return this.schoolManagerService.udpateContact(school_id, dto);
  }
}
