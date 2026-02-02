import { ConflictException, Injectable } from "@nestjs/common";

import path = require("path");

import { EventEmitter2 } from "@nestjs/event-emitter";

import { S3Service } from "../../../providers/s3/s3.service";
import { StudentService } from "../../tenanted/student/student.service";
import { MessageDto } from "../../utils/dtos/message.dto";
import { ORG_PATH } from "../../utils/pathes/s3";
import { ApplicationEventEnum } from "../users-manager/enums/application-event ";
import { UpdateStudentProfileDto } from "../../apis/auth-api/dtos/update-student-profile.dto";

@Injectable()
export class StudentAuthManagerService {
  constructor(
    private studentService: StudentService,
    private eventEmitter: EventEmitter2,
    private s3Service: S3Service
  ) {}

  async updateProfile(id: string, dto: UpdateStudentProfileDto): Promise<MessageDto> {
    if (dto.username) {
      const student = await this.studentService.findOne({ where: { username: dto.username } });
      if (student) throw new ConflictException("username taken");
    }
    await this.studentService.update(id, dto);
    return new MessageDto("profile updated");
  }

  async updateAvatar(id: string, { originalname, buffer }: Express.Multer.File, org_id: string): Promise<MessageDto> {
    const user = await this.studentService.findOne({ where: { id } });
    const oldFilePath = `${ORG_PATH.students(org_id)}/${user.id}/${path.basename(user.avatar || "")}`;
    const newFilePath = `${ORG_PATH.students(org_id)}/${user.id}/avatar_${Date.now()}_${path.extname(originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.studentService.update(id, { avatar });
    if (user.avatar) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar updated");
  }
}
