import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../../auth/guards/role-auth.guard";
import { School } from "../../../../tenanted/school/school.entity";
import { Role } from "../../../../tenanted/user/enums/role.enum";
import { PageDto } from "../../../../utils/dtos/page.dto";
import { CreateSchoolDto } from "../dtos/create-school.dto";
import { SchoolOptionDto } from "../dtos/school-option.dto";
import { SchoolBaseApiService } from "./school-base-api.service";

@ApiTags("School API (Admin)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("admin/school")
export class SchoolBaseApiController {
  constructor(private schoolBaseApiService: SchoolBaseApiService) {}

  @Post()
  async createSchool(@Body() dto: CreateSchoolDto): Promise<School> {
    return this.schoolBaseApiService.createSchool(dto);
  }

  @Get()
  async getSchools(@Query() pageOptionsDto: SchoolOptionDto): Promise<PageDto<School>> {
    return this.schoolBaseApiService.getSchools(pageOptionsDto);
  }
}
