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
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBearerAuth, ApiHeader, ApiTags } from "@nestjs/swagger";

import { Roles } from "../../../auth/decorators/roles.decorator";
import { JwtAuthGuard } from "../../../auth/guards/jwt-auth.guard";
import { RolesAuthGuard } from "../../../auth/guards/role-auth.guard";
import { Assigment } from "../../../tenanted/assigment/assigment.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { AssignClassDto } from "./dtos/assign-class.dto";
import { AssignLessonDto } from "./dtos/assign-lesson.dto";
import { AssignTaskDto } from "./dtos/assign-task.dto";
import { CreateAssigmentDto } from "./dtos/create-assigment.dto";
import { UnassignClassDto } from "./dtos/unassigne-class.dto";
import { UpdateAssigmentDto } from "./dtos/update-assigment.dto";
import { SchoolAssigmentManagerApiService } from "./school-assigment-manager-api.service";
import { AssignStudentDto } from "./dtos/assign-student.dto";
import { UnassignStudentDto } from "./dtos/unassigne-student.dto";
import { AssignCourseDto } from "./dtos/assign-course.dto";
import { UnassignCourseDto } from "./dtos/unassign-class.dto";
import { AssignSkillDto } from "./dtos/assign-skill.dto";
import { UnassignSkillDto } from "./dtos/unassign-skill.dto";

@ApiTags("School Assigment API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/school/:school_id/assignment")
export class SchoolAssigmentManagerApiController {
  constructor(private schoolAssigmentManagerApiSerice: SchoolAssigmentManagerApiService) {}
  @Get()
  async getAssigmentList(@Param("school_id", new ParseUUIDPipe()) school_id: string): Promise<Assigment[]> {
    return this.schoolAssigmentManagerApiSerice.getAssigmentList(school_id);
  }

  @Get("/:id")
  async getAssigment(@Param("id", new ParseUUIDPipe()) id: string): Promise<Assigment> {
    return this.schoolAssigmentManagerApiSerice.getAssigment(id);
  }

  @Post()
  async createAssigment(
    @Param("school_id", new ParseUUIDPipe()) school_id: string,
    @Body() dto: CreateAssigmentDto
  ): Promise<Assigment> {
    return this.schoolAssigmentManagerApiSerice.createAssigment(school_id, dto);
  }

  @Patch("/:id")
  async updateAssigment(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateAssigmentDto
  ): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.updateAssigment(id, dto);
  }

  @Delete("/:id")
  async removeAssigment(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.removeAssigment(id);
  }

  @Patch("/:id/lesson")
  async assignLesson(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AssignLessonDto): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.assignLesson(id, dto);
  }

  @Patch("/:id/task")
  async assignTask(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AssignTaskDto): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.assignTask(id, dto);
  }

  @Patch("/:id/student")
  async assignStudent(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: AssignStudentDto
  ): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.assignStudent(id, dto);
  }

  @Delete("/:id/student")
  async unassigneStudent(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UnassignStudentDto
  ): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.unassigneStudent(id, dto);
  }

  @Patch("/:id/class")
  async assignClass(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AssignClassDto): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.assignClass(id, dto);
  }

  @Delete("/:id/class")
  async unassigneClass(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UnassignClassDto
  ): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.unassigneClass(id, dto);
  }

  @Patch("/:id/course")
  async assignCourse(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AssignCourseDto): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.assignCourse(id, dto);
  }

  @Delete("/:id/course")
  async unassigneCourse(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UnassignCourseDto
  ): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.unassigneCourse(id, dto);
  }

  @Patch("/:id/skill")
  async assignSkill(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AssignSkillDto): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.assignSkill(id, dto);
  }

  @Delete("/:id/skill")
  async unassigneSkill(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: UnassignSkillDto
  ): Promise<MessageDto> {
    return this.schoolAssigmentManagerApiSerice.unassigneSkill(id, dto);
  }
}
