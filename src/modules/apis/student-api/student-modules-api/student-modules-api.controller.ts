import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { CourseUnit } from "../../../tenanted/course-unit/course-unit.entity";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { StudentModulesApiService } from "./student-modules-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";

@ApiTags("Module API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("student/module")
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
export class StudenModulesApiController {
  constructor(private studentModulesApiService: StudentModulesApiService) {}

  @Get(":id")
  async getModule(
    @Request() request: RequestWithMeta,
    @Param("id", new ParseUUIDPipe()) id: string
  ): Promise<CourseUnit> {
    return this.studentModulesApiService.getModule(id);
  }
}
