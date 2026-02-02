import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiQuery, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { Assigment } from "../../../tenanted/assigment/assigment.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { MyAssignmentsSearchOptions } from "./dtos/my-assignment-search-options.dto";
import { StudentAssignmentsApiService } from "./students-assignments-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";

@ApiTags("Assignments API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("student/assignment")
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
export class StudentAssignmentsApiController {
  constructor(private studentAssignmentsApiService: StudentAssignmentsApiService) {}

  @Get()
  @ApiQuery({ name: "class_id", type: "string" })
  async getAssignments(
    @Request() request: RequestWithMeta,
    @Query() pageOptionsDto: MyAssignmentsSearchOptions
  ): Promise<PageDto<Assigment>> {
    return this.studentAssignmentsApiService.getAssignments(request.user.studentID, pageOptionsDto);
  }

  @Patch("/:assignment_id/pin")
  async pinAssignment(
    @Request() request: RequestWithMeta,
    @Param("assignment_id", new ParseUUIDPipe()) assignment_id: string
  ): Promise<MessageDto> {
    return this.studentAssignmentsApiService.pingAssignment(request.user.studentID, assignment_id);
  }

  @Patch("/:assignment_id/unpin")
  async unpinAssignment(
    @Request() request: RequestWithMeta,
    @Param("assignment_id", new ParseUUIDPipe()) assignment_id: string
  ): Promise<MessageDto> {
    return this.studentAssignmentsApiService.unpingAssignment(request.user.studentID, assignment_id);
  }

  @Get("/:assignment_id")
  async getAssignment(
    @Request() request: RequestWithMeta,
    @Param("assignment_id", new ParseUUIDPipe()) assignment_id: string
  ): Promise<Assigment> {
    return this.studentAssignmentsApiService.getAssignment(request.user.studentID, assignment_id);
  }
}
