import { Injectable } from "@nestjs/common";

import { CourseCourseUnitManagerService } from "../../../managers/course-course-unit-manager/course-course-unit-manager.service";
import { CourseManagerService } from "../../../managers/course-manager/course-manager.service";
import { Course } from "../../../tenanted/course/course.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { ClassSearchOptions } from "../school-class-manager-api/dtos/class-search-option.dto";
import { AddModuleToCourseDto } from "./dtos/add-module-to-course.dto";
import { CreateCourseDto } from "./dtos/create-course.dto";
import { RemoveModuleFromCourseDto } from "./dtos/remove-module-from-course.dto";
import { UpdateCoursetDto } from "./dtos/update-course.dto";
import path = require("path");
import { EventEmitter2 } from "@nestjs/event-emitter";

import { S3Service } from "../../../../providers/s3/s3.service";
import { ApplicationEventEnum } from "../../../managers/users-manager/enums/application-event ";
import { UsersManagerService } from "../../../managers/users-manager/users-managers.service";
import { ORG_PATH } from "../../../utils/pathes/s3";
import { AddAuthorDto } from "./dtos/add-author.dto";
import { RemoveAuthorDto } from "./dtos/remove-author.dto";

@Injectable()
export class CourseManagerApiService {
  constructor(
    private s3Service: S3Service,
    private userManagerService: UsersManagerService,
    private courseManagerService: CourseManagerService,
    private eventEmitter: EventEmitter2,
    private courseCourseUnitService: CourseCourseUnitManagerService
  ) {}

  async getCourseList(dto: ClassSearchOptions): Promise<PageDto<Course>> {
    return this.courseManagerService.getList(dto);
  }

  async getCourse(id: string): Promise<Course> {
    return this.courseManagerService.getCourse(id);
  }

  async createCourse(dto: CreateCourseDto): Promise<Course> {
    return this.courseManagerService.create(dto);
  }

  async updateCourse(id: string, dto: UpdateCoursetDto): Promise<MessageDto> {
    this.courseManagerService.update(id, dto);
    return new MessageDto("Course udpated");
  }

  async updateCover(id: string, file: Express.Multer.File, org_id: string): Promise<MessageDto> {
    const course = await this.courseManagerService.getCourse(id);
    const oldFilePath = course.cover ? `${ORG_PATH.courses(org_id, id)}/${path.basename(course.cover)}` : "";
    const newFilePath = `${ORG_PATH.courses(org_id, id)}/${Date.now()}_cover${path.extname(file.originalname)}`;
    const cover = await this.s3Service.uploadFile(newFilePath, file.buffer);

    await this.courseManagerService.updateCover(id, { cover });
    if (course.cover) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("Cover updated");
  }

  async addUnit(id: string, dto: AddModuleToCourseDto): Promise<MessageDto> {
    await this.courseCourseUnitService.addUnitToCourse(id, dto);
    return new MessageDto("lesson added to class");
  }

  async removeUnit(id: string, dto: RemoveModuleFromCourseDto): Promise<MessageDto> {
    await this.courseCourseUnitService.removeUnitFromCourse(id, dto);
    return new MessageDto("lesson remod from class");
  }

  async removeCourse(id: string): Promise<MessageDto> {
    this.courseManagerService.remove(id);
    return new MessageDto("Course removed");
  }
}
