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
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../../auth/guards/role-auth.guard";
import { Class } from "../../../../tenanted/class/class.entity";
import { Role } from "../../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../../utils/dtos/message.dto";
import { RequestWithMeta } from "../../../../utils/interfaces/request-with-meta.interface";
import { UpdateClassDto } from "../../../manager-api/school-class-manager-api/dtos/update-class.dto";
import { CreateClassDto } from "../dtos/create-class.dto";
import { SchoolClassesApiService } from "./school-classes-api.service";

@ApiTags("Classes API (Admin)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("admin/school")
@Controller()
export class SchoolClassesApiController {
  constructor(private schoolClassesApiService: SchoolClassesApiService) {}
  @Post("/:id/class")
  async createClass(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: CreateClassDto,
    @Request() request: RequestWithMeta
  ): Promise<Class> {
    return this.schoolClassesApiService.createClass(id, request.org_id, dto);
  }

  @Get("/:id/class")
  async getClasses(@Param("id", new ParseUUIDPipe()) id: string): Promise<Class[]> {
    return this.schoolClassesApiService.getClasses(id);
  }

  @Patch("/:id/class/:class_id")
  async updateClasses(
    @Param("class_id", new ParseUUIDPipe()) class_id: string,
    @Body() dto: UpdateClassDto
  ): Promise<MessageDto> {
    return this.schoolClassesApiService.updateClass(class_id, dto);
  }

  @Delete("/:id/class/:class_id")
  async deleteClass(@Param("class_id", new ParseUUIDPipe()) class_id: string): Promise<MessageDto> {
    return this.schoolClassesApiService.deleteClass(class_id);
  }
}
