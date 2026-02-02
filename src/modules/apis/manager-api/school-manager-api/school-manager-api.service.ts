import { Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import path = require("path");
import { S3Service } from "../../../../providers/s3/s3.service";
import { SchoolMangerService } from "../../../managers/school-manager/school-manager.service";
import { ApplicationEventEnum } from "../../../managers/users-manager/enums/application-event ";
import { SchoolService } from "../../../tenanted/school/school.service";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { ORG_PATH } from "../../../utils/pathes/s3";

@Injectable()
export class SchoolManagerApiService {
  constructor(
    private schoolManagerService: SchoolMangerService,
    private schoolService: SchoolService,
    private eventEmitter: EventEmitter2,
    private s3Service: S3Service
  ) {}

  async updateAvatar(id: string, { originalname, buffer }: Express.Multer.File, org_id: string): Promise<MessageDto> {
    const school = await this.schoolManagerService.getSchool(id);
    const oldFilePath = `${ORG_PATH.schools(org_id, id)}/${path.basename(school.avatar || "")}`;
    const newFilePath = `${ORG_PATH.schools(org_id, id)}/${Date.now()}_avatar${path.extname(originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.schoolService.update(id, { avatar });
    if (school.avatar) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar updated");
  }

  async updateCover(id: string, file: Express.Multer.File, org_id: string): Promise<MessageDto> {
    const school = await this.schoolManagerService.getSchool(id);
    const oldFilePath = `${ORG_PATH.schools(org_id, id)}/${path.basename(school.cover || "")}`;
    const newFilePath = `${ORG_PATH.schools(org_id, id)}/${Date.now()}_cover${path.extname(file.originalname)}`;
    const cover = await this.s3Service.uploadFile(newFilePath, file.buffer);

    await this.schoolService.update(id, { cover });
    if (school.cover) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar updated");
  }
}
