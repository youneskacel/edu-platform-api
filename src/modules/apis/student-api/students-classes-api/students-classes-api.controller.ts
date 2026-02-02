import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  Request,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { ClassMentorManagerService } from "../../../managers/class-mentor-manager/class-mentor-manager.service";
import { Class } from "../../../tenanted/class/class.entity";
import { User } from "../../../tenanted/user/user.entity";
import { PageDto } from "../../../utils/dtos/page.dto";
import { RequestWithMeta } from "../../../utils/interfaces/request-with-meta.interface";
import { MyClassesSearchOptions } from "./dtos/my-class-search-options.dto";
import { StudentClassesApiService } from "./students-classes-api.services";
import { Roles } from "../../../auth/decorators/roles.decorator";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { StudentJoinClassDto } from "../../admin-api/school-api/dtos/join-class.dto";
import { StudentService } from "../../../tenanted/student/student.service";
import { PageOptionsDto } from "../../../utils/dtos/page-option.dto";
import { Student } from "../../../tenanted/student/student.entity";

@ApiTags("Class API (STUDENT)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(ClassSerializerInterceptor)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Student)
@Controller("student/class")
export class StudentClassesApiController {
  constructor(
    private studentService: StudentService,
    private studentClasssesApiService: StudentClassesApiService,
    private classMentorManagerService: ClassMentorManagerService
  ) {}

  @Get()
  async getClasses(
    @Request() request: RequestWithMeta,
    @Query() pageOptionsDto: MyClassesSearchOptions
  ): Promise<PageDto<Class>> {
    return this.studentClasssesApiService.getClasses(request.user.studentID, pageOptionsDto);
  }

  @Get("/:class_id")
  async getClass(
    @Request() request: RequestWithMeta,
    @Param("class_id", new ParseUUIDPipe()) class_id: string
  ): Promise<Class> {
    return this.studentClasssesApiService.getClass(request.user.studentID, class_id);
  }

  @Get("/:class_id/students")
  async getClassStudents(
    @Param("class_id", new ParseUUIDPipe()) class_id: string,
    @Query() pageOptionsDto: PageOptionsDto
  ): Promise<PageDto<Student>> {
    return this.studentService.getByClass(class_id, pageOptionsDto);
  }

  @Get("/:class_id/mentor")
  async getClassMentors(@Param("class_id", new ParseUUIDPipe()) class_id: string): Promise<User[]> {
    return this.classMentorManagerService.getClassMentors(class_id);
  }

  @Post("/join")
  async joinClass(
    @Request() request: RequestWithMeta,
    @Body() dto: StudentJoinClassDto
  ): Promise<{ status: string; tribe: Class }> {
    return this.studentClasssesApiService.joinClass(request.user.studentID, dto);
  }
}
