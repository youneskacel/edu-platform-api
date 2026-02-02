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
  Req,
  Request,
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
  ApiQuery,
  ApiTags,
} from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { User } from "../../../tenanted/user/user.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { ParseImagePipe } from "../../../utils/parser/parse-image.pipe";
import { FILE_SCHEMA } from "../../../utils/swagger/file-schema.swagger";
import { CreateMemberDto } from "./dtos/create-member.dto";
import { SubmiInviteDto } from "./dtos/submit-invite.dto";
import { UpdateMemberDto } from "./dtos/update-member.dto";
import { UserOptionDto } from "./dtos/user-options.dto";
import { UserApiService } from "./user-api.service";

@ApiTags("User API (Admin)")
@ApiBearerAuth()
@ApiHeader({ name: "x-tenant-id" })
@Roles(Role.Admin, Role.Owner)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("admin/org/user")
export class OrganizationUserApiController {
  constructor(private userApiService: UserApiService) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesAuthGuard)
  @ApiQuery({ name: "name", type: "string" })
  @ApiQuery({ name: "email", type: "string" })
  @ApiQuery({ name: "school_id", type: "string" })
  @ApiQuery({ name: "role", enum: [Role.Admin, Role.Manager] })
  async getUsers(@Query() pageOptionsDto: UserOptionDto): Promise<PageDto<User>> {
    return this.userApiService.getMembers(pageOptionsDto);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesAuthGuard)
  async createUser(@Req() request: RequestWithMeta, @Body() dto: CreateMemberDto): Promise<User> {
    return this.userApiService.inviteMember(request.org_name, dto);
  }

  @Patch("/:id/avatar")
  @UseGuards(JwtAuthGuard, RolesAuthGuard)
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async updateAvatar(
    @Request() request: RequestWithMeta,
    @Param("id", new ParseUUIDPipe()) id: string,
    @UploadedFile(new ParseImagePipe(200_000))
    file: Express.Multer.File
  ): Promise<MessageDto> {
    return this.userApiService.updateAvatar(id, file, request.org_id, request.user.id);
  }

  @Get("/:id")
  @UseGuards(JwtAuthGuard, RolesAuthGuard)
  async getUser(@Param("id", new ParseUUIDPipe()) id: string): Promise<User> {
    return this.userApiService.getMember(id);
  }

  @Patch("/:id")
  @UseGuards(JwtAuthGuard, RolesAuthGuard)
  async udpateUser(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateMemberDto,
    @Request() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.userApiService.updateMember(id, dto, request.user.id);
  }

  @Delete("/:id")
  @UseGuards(JwtAuthGuard, RolesAuthGuard)
  async deleteUser(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Request() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.userApiService.deleteMemeber(id, request.user.id);
  }

  @Post("/submitInvite")
  async submitInviteUser(@Req() request: RequestWithMeta, @Body() dto: SubmiInviteDto): Promise<MessageDto> {
    return this.userApiService.submitInvite(request.org_name, dto);
  }
}
