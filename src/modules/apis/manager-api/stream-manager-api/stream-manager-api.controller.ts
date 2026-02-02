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
import { StreamManagerService } from "../../../managers/stream-manager/stream-manager.service";
import { Stream } from "../../../tenanted/stream/stream.entity";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { AddClassToStream } from "./dtos/add-class-to-stream.dto";
import { AddStudentToStream } from "./dtos/add-student-to-stream.dto";
import { InviteByEmailToStream } from "./dtos/invite-by-email-to-stream.dto";
import { UpdateStreamDto } from "./dtos/update-stream.dto";

@ApiTags("Stream API (Manager)")
@ApiHeader({ name: "x-tenant-id" })
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesAuthGuard)
@Roles(Role.Admin, Role.Owner, Role.Manager, Role.Editor)
@UseInterceptors(ClassSerializerInterceptor)
@Controller("manager/stream")
export class StreamManagerApiController {
  constructor(private streamManagerService: StreamManagerService) {}

  @Get("/:id")
  async getStream(@Param("id", new ParseUUIDPipe()) id: string): Promise<Stream> {
    return this.streamManagerService.getById(id);
  }

  @Post()
  async createStream(): Promise<Stream> {
    return this.streamManagerService.create();
  }

  @Patch("/:id")
  async updateStream(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: UpdateStreamDto): Promise<MessageDto> {
    await this.streamManagerService.update(id, dto);
    return new MessageDto("Stream udpated");
  }

  @Patch("/:id/class/invite")
  async addClass(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AddClassToStream): Promise<MessageDto> {
    await this.streamManagerService.addClassToStream(id, dto);
    return new MessageDto("Stream udpated");
  }

  @Patch("/:id/student/invite")
  async addStudent(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() dto: InviteByEmailToStream
  ): Promise<MessageDto> {
    await this.streamManagerService.inviteByEmail(id, dto);
    return new MessageDto("Stream udpated");
  }

  @Patch("/:id/student/invite")
  async addByEmail(@Param("id", new ParseUUIDPipe()) id: string, @Body() dto: AddStudentToStream): Promise<MessageDto> {
    await this.streamManagerService.addStudentToStream(id, dto);
    return new MessageDto("Stream udpated");
  }

  @Delete("/:id")
  async removeStream(@Param("id", new ParseUUIDPipe()) id: string): Promise<MessageDto> {
    await this.streamManagerService.remove(id);
    return new MessageDto("Stream removed");
  }
}
