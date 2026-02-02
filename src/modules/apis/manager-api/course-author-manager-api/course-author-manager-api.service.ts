import { Injectable } from "@nestjs/common";

import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import path = require("path");
import { EventEmitter2 } from "@nestjs/event-emitter";

import { S3Service } from "../../../../providers/s3/s3.service";
import { CourseAuthorManagerService } from "../../../managers/course-author-manager/course-author-manager.service";
import { ApplicationEventEnum } from "../../../managers/users-manager/enums/application-event ";
import { CourseAuthor } from "../../../tenanted/course-authors/course-authors.entity";
import { ORG_PATH } from "../../../utils/pathes/s3";
import { CourseAuthorSearchOptions } from "./dtos/course-author-search-option.dto";
import { CreateCourseAuthorDto } from "./dtos/create-course-author.dto";
import { UpdateCourseAuthorDto } from "./dtos/update-course-author.dto";

@Injectable()
export class CourseAuthorManagerApiService {
  constructor(
    private s3Service: S3Service,
    private courseAuthorManagerService: CourseAuthorManagerService,
    private eventEmitter: EventEmitter2
  ) {}

  async getCourseAuthorList(dto: CourseAuthorSearchOptions): Promise<PageDto<CourseAuthor>> {
    return this.courseAuthorManagerService.getList(dto);
  }

  async getCourseAuthor(id: string): Promise<CourseAuthor> {
    return this.courseAuthorManagerService.getCourseAuthor(id);
  }

  async createCourseAuthor(dto: CreateCourseAuthorDto): Promise<CourseAuthor> {
    return this.courseAuthorManagerService.create(dto);
  }

  async updateCourseAuthor(id: string, dto: UpdateCourseAuthorDto): Promise<MessageDto> {
    this.courseAuthorManagerService.update(id, dto);
    return new MessageDto("author udpated");
  }

  async updateAvatar(id: string, file: Express.Multer.File, org_id: string): Promise<MessageDto> {
    const author = await this.courseAuthorManagerService.getCourseAuthor(id);
    const oldFilePath = author.avatar ? `${ORG_PATH.courses(org_id, id)}/${path.basename(author.avatar)}` : "";
    const newFilePath = `${ORG_PATH.author(org_id, id)}/${Date.now()}_avatar${path.extname(file.originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, file.buffer);

    await this.courseAuthorManagerService.updateAvatar(id, { avatar });
    if (author.avatar) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("Cover updated");
  }

  async removeCourseAuthor(id: string): Promise<MessageDto> {
    this.courseAuthorManagerService.remove(id);
    return new MessageDto("author removed");
  }
}
