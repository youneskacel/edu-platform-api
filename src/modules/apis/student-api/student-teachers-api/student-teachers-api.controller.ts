import { ClassSerializerInterceptor, Controller, Get, Request, UseGuards, UseInterceptors } from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { User } from "../../../tenanted/user/user.entity";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { StudentTeachersApiService } from "./student-teachers-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";

@ApiTags("Classmate API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
@Controller("student/classmates")
export class StudentTeachersApiController {
  constructor(private studentTeachersApiService: StudentTeachersApiService) {}

  @Get()
  async getClassmates(@Request() request: RequestWithMeta): Promise<User[]> {
    return this.studentTeachersApiService.getMyTeachers(request.user.studentID);
  }
}
