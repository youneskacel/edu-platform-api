import { Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import path = require("path");
import { S3Service } from "../../../../providers/s3/s3.service";
import { SchoolStudentsManagerService } from "../../../managers/school-students-manager/school-students-manager.service";
import { ApplicationEventEnum as Event } from "../../../managers/users-manager/enums/application-event ";
import { Student } from "../../../tenanted/student/student.entity";
import { StudentService } from "../../../tenanted/student/student.service";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { ORG_PATH } from "../../../utils/pathes/s3";
import { CreateStudentDto } from "./dtos/create-student.dto";
import { InviteStudentDto } from "./dtos/invite-student.dto";
import { SchoolSearchOptions } from "./dtos/school-search-options.dto";
import { UpdateStudentDto } from "./dtos/update-student.dto";

@Injectable()
export class SchoolStudentManagerApiService {
  constructor(
    private schoolStudentManager: SchoolStudentsManagerService,
    private studentService: StudentService,
    private eventEmitter: EventEmitter2,
    private s3Service: S3Service
  ) {}

  async inviteStudent(school_id: string, dto: InviteStudentDto, tenant: string): Promise<MessageDto> {
    await this.schoolStudentManager.inviteStudent(school_id, dto, tenant);
    return new MessageDto("student invited");
  }

  async getStudent(student_id: string): Promise<Student> {
    return this.schoolStudentManager.getStudent(student_id);
  }

  async getStudents(school_id: string, dto: SchoolSearchOptions): Promise<PageDto<Student>> {
    return this.schoolStudentManager.getStudentsBySchool(school_id, dto);
  }

  async createStudent(school_id: string, dto: CreateStudentDto): Promise<Student> {
    return this.schoolStudentManager.createStudent(school_id, dto);
  }

  async updateStudent(student_id: string, dto: UpdateStudentDto): Promise<MessageDto> {
    await this.schoolStudentManager.updateStudent(student_id, dto);
    return new MessageDto("student updated");
  }

  async updateAvatar(id: string, { originalname, buffer }: Express.Multer.File, org_id: string): Promise<MessageDto> {
    const student = await this.schoolStudentManager.getStudent(id);
    const oldFilePath = `${ORG_PATH.students(org_id)}/${id}${path.basename(student.avatar || "")}`;
    const newFilePath = `${ORG_PATH.students(org_id)}/${id}${path.extname(originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.studentService.update(id, { avatar });
    if (student.avatar) this.eventEmitter.emit(Event.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar udpated");
  }

  async deleteStudent(student_id: string): Promise<MessageDto> {
    await this.schoolStudentManager.deleteStudent(student_id);
    return new MessageDto("student deleted");
  }
}
