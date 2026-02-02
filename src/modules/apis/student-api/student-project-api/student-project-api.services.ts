import { Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";

import { StudentProjectManagerService } from "../../../managers/student-project-manager/student-project-manager.service";
import { StudentService } from "../../../tenanted/student/student.service";
import { StudentProject } from "../../../tenanted/student-project/student-project.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { CreateProjectDto } from "./dtos/create-project.dto";
import { MyProjectSearchOptions } from "./dtos/search-project.dto";
import { UpdateProjectDto } from "./dtos/update-project.dto";
import path = require("path");
import { S3Service } from "../../../../providers/s3/s3.service";
import { ApplicationEventEnum } from "../../../managers/users-manager/enums/application-event ";
import { ORG_PATH } from "../../../utils/pathes/s3";
import { MyPublicProjectSearchOptions } from "./dtos/public-project-search.dto";

@Injectable()
export class StudentProjectApiService {
  constructor(
    private s3Service: S3Service,
    private eventEmitter: EventEmitter2,
    private studentProjectManagerService: StudentProjectManagerService,
    private studentService: StudentService
  ) {}

  async getPublicProjectList(dot: MyPublicProjectSearchOptions): Promise<PageDto<StudentProject>> {
    return this.studentProjectManagerService.getPublicProjcetList(dot);
  }

  async getProjectList(student_id: string, dto: MyProjectSearchOptions): Promise<PageDto<StudentProject>> {
    return this.studentProjectManagerService.getProjcetList(student_id, dto);
  }

  async getProject(id: string, student_id: string): Promise<StudentProject> {
    await this.studentProjectManagerService.checkPermission(id, student_id);
    return this.studentProjectManagerService.getProject(id, student_id);
  }

  async create(dto: CreateProjectDto, student_id: string): Promise<StudentProject> {
    const student = await this.studentService.findOne({ where: { id: student_id }, relations: { projects: true } });
    const project = await this.studentProjectManagerService.create({ ...dto });
    student.projects.push(project);
    await this.studentService.repository.save(student);
    return project;
  }

  async update(id: string, student_id: string, dto: UpdateProjectDto): Promise<MessageDto> {
    await this.studentProjectManagerService.checkPermission(id, student_id);
    await this.studentProjectManagerService.update(id, student_id, dto);
    return new MessageDto("project updated");
  }

  async updateCover(
    id: string,
    { originalname, buffer }: Express.Multer.File,
    org_id: string,
    studet_id: string
  ): Promise<MessageDto> {
    const project = await this.studentProjectManagerService.getProject(id);
    const oldFilePath = `${ORG_PATH.schools(org_id, id)}/${path.basename(project.cover || "")}`;
    const newFilePath = `${ORG_PATH.schools(org_id, id)}/${Date.now()}_cover${path.extname(originalname)}`;
    const cover = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.studentProjectManagerService.update(id, studet_id, { cover });
    if (project.cover) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("cover updated");
  }

  async updateAvatar(
    id: string,
    { originalname, buffer }: Express.Multer.File,
    org_id: string,
    studet_id: string
  ): Promise<MessageDto> {
    const project = await this.studentProjectManagerService.getProject(id);
    const oldFilePath = `${ORG_PATH.schools(org_id, id)}/${path.basename(project.avatar || "")}`;
    const newFilePath = `${ORG_PATH.schools(org_id, id)}/${Date.now()}_avatar${path.extname(originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.studentProjectManagerService.update(id, studet_id, { avatar });
    if (project.cover) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("cover updated");
  }

  async remove(id: string, student_id: string): Promise<MessageDto> {
    await this.studentProjectManagerService.checkPermission(id, student_id);
    await this.studentProjectManagerService.remove(id, student_id);
    return new MessageDto("project removed");
  }
}
