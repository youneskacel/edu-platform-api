import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Query,
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { Student } from "../../../tenanted/student/student.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { MyClassmateSearchOptions } from "./dtos/my-courses-search-options.dto";
import { StudentClassmateApiService } from "./student-classmate-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";

@ApiTags("Classmate API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("student/classmates")
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
export class StudentClassmateApiController {
  constructor(private studentClassmateApiService: StudentClassmateApiService) {}

  @Get()
  async getClassmates(
    @Request() request: RequestWithMeta,
    @Query() pageOptionsDto: MyClassmateSearchOptions
  ): Promise<PageDto<Student>> {
    return this.studentClassmateApiService.getClassmates(request.user.studentID, pageOptionsDto);
  }

  @Get(":id")
  async getClassmate(
    @Request() request: RequestWithMeta,
    @Param("id", new ParseUUIDPipe()) id: string
  ): Promise<Student> {
    return this.studentClassmateApiService.getClassmate(id);
  }
}
