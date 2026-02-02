import { Body, ClassSerializerInterceptor, Controller, Post, Req, UseGuards, UseInterceptors } from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { ChompleteChalangeDTO } from "./dtos/complete-chalange.dto";
import { StudentProgressManagerService } from "../../../managers/student-progress-manager/student-progress-manager.service";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";

@ApiTags("Project API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
@Controller("student/progress")
export class StudenProgressApiController {
  constructor(private studentProgressManagerService: StudentProgressManagerService) {}

  @Post("complete-chalange")
  async completeChalange(@Req() request: RequestWithMeta, @Body() dto: ChompleteChalangeDTO): Promise<MessageDto> {
    await this.studentProgressManagerService.completeChalange(request.user.studentID, dto);
    return new MessageDto("lesson completed successfully");
  }
}
