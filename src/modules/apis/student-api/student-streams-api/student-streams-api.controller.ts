import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { Stream } from "../../../tenanted/stream/stream.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../../utils/dtos/page-option.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { StudentStreamsApiService } from "./student-streams-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";

@ApiTags("Classmate API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
@Controller("student/classmates")
export class StudentStreamsApiController {
  constructor(private studentStreamsApiService: StudentStreamsApiService) {}

  @Get()
  async getMyStreams(@Request() request: RequestWithMeta, @Query() dto: PageOptionsDto): Promise<PageDto<Stream>> {
    return this.studentStreamsApiService.getMyStreams(request.user.studentID, dto);
  }
}
