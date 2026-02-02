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
import { CodeAssignment } from "../../../tenanted/code-assignment/code-assignment.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { CodeAssignmentManagerApiService } from "./code-assignment-manager-api.service";
import { CodeAssignmentSearchOptions } from "./dtos/code-assignment-search-option.dto";
import { CreateCodeAssignmentDto } from "./dtos/create-code-assignment.dto";
import { UpdateCodeAssignmentDto } from "./dtos/update-code-assignment.dto";

@ApiTags("Task API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/task")
export class CodeAssignmentManagerApiController {
  constructor(private codeAssignmentManagerApiService: CodeAssignmentManagerApiService) {}
  @Get()
  async getCodeAssignmentList(@Query() dto: CodeAssignmentSearchOptions): Promise<PageDto<CodeAssignment>> {
    return this.codeAssignmentManagerApiService.getCodeAssignmentList(dto);
  }

  @Get("/:id")
  async getCodeAssignment(@Param("id", new ParseUUIDPipe()) id: string): Promise<CodeAssignment> {
    return this.codeAssignmentManagerApiService.getCodeAssignment(id);
  }

  @Post()
  async createCodeAssignment(@Body() dto: CreateCodeAssignmentDto): Promise<CodeAssignment> {
    return this.codeAssignmentManagerApiService.createCodeAssignment(dto);
  }

  @Patch("/:id")
  async updateCodeAssignment(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateCodeAssignmentDto
  ): Promise<MessageDto> {
    return this.codeAssignmentManagerApiService.updateCodeAssignment(id, dto);
  }

  @Delete("/:id")
  async removeCodeAssignment(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    return this.codeAssignmentManagerApiService.removeCodeAssignment(id);
  }
}
