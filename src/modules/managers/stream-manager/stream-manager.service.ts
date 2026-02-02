import { Injectable, NotFoundException } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { FindOptionsRelations } from "typeorm";
import { adjectives, animals, colors, uniqueNamesGenerator } from "unique-names-generator";
import { v4 as uuidv4 } from "uuid";

import { AddClassToStream } from "../../apis/manager-api/stream-manager-api/dtos/add-class-to-stream.dto";
import { AddStudentToStream } from "../../apis/manager-api/stream-manager-api/dtos/add-student-to-stream.dto";
import { InviteByEmailToStream } from "../../apis/manager-api/stream-manager-api/dtos/invite-by-email-to-stream.dto";
import { UpdateStreamDto } from "../../apis/manager-api/stream-manager-api/dtos/update-stream.dto";
import { Stream } from "../../tenanted/stream/stream.entity";
import { StreamService } from "../../tenanted/stream/stream.service";
import { MessageDto } from "../../utils/dtos/message.dto";
import { SchoolClassManagerService } from "../school-class-manager/school-class-manager.service";
import { StudentManagerService } from "../student-manager/student-manager.service";
import { ApplicationEventEnum } from "../users-manager/enums/application-event ";

@Injectable()
export class StreamManagerService {
  constructor(
    private streamService: StreamService,
    private schoolClassManagerService: SchoolClassManagerService,
    private studentManagerService: StudentManagerService,
    private eventEmmiter: EventEmitter2
  ) {}

  async getById(id: string, relations?: FindOptionsRelations<Stream>): Promise<Stream> {
    const stream = this.streamService.findOne({ where: { id }, relations });
    if (!stream) throw new NotFoundException("stream doesn't exist");
    return stream;
  }

  async create(): Promise<Stream> {
    return this.streamService.create({
      name: uniqueNamesGenerator({ dictionaries: [adjectives, animals, colors] }),
      description: "(EMPTY)",
      accessKey: uuidv4(),
    });
  }

  async update(id: string, dto: UpdateStreamDto): Promise<void> {
    await this.getById(id);
    await this.streamService.update(id, dto);
  }

  async addClassToStream(id: string, dto: AddClassToStream): Promise<MessageDto> {
    const stream = await this.getById(id, { students: true });
    const schoolClass = await this.schoolClassManagerService.getClass(dto.class_id, { students: true });
    stream.students.push(...schoolClass.students);
    await this.streamService.repository.save(stream);
    return new MessageDto("all student from class was invited");
  }

  async addStudentToStream(id: string, dto: AddStudentToStream): Promise<MessageDto> {
    const stream = await this.getById(id, { students: true });
    const student = await this.studentManagerService.getStudent(dto.student_id);
    stream.students.push(student);
    await this.streamService.repository.save(stream);
    return new MessageDto("student was invited");
  }

  async inviteByEmail(id: string, dto: InviteByEmailToStream): Promise<MessageDto> {
    const stream = await this.getById(id);
    this.eventEmmiter.emit(ApplicationEventEnum.INVITE_TO_STREAM, dto.email, stream);
    return new MessageDto("invite was sended");
  }

  async remove(id: string): Promise<void> {
    await this.getById(id);
    await this.streamService.remove(id);
  }
}
