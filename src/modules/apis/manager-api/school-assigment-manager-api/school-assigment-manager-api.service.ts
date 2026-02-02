import { Injectable } from "@nestjs/common";

import { AssigmentManagerService } from "../../../managers/assigment-manager/assigment-manager.service";
import { AssignmentDetailsManagerService } from "../../../managers/assignment-details-manager/assignment-details-manager.service";
import { Assigment } from "../../../tenanted/assigment/assigment.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { AssignClassDto } from "./dtos/assign-class.dto";
import { AssignLessonDto } from "./dtos/assign-lesson.dto";
import { AssignTaskDto } from "./dtos/assign-task.dto";
import { CreateAssigmentDto } from "./dtos/create-assigment.dto";
import { UnassignClassDto } from "./dtos/unassigne-class.dto";
import { UpdateAssigmentDto } from "./dtos/update-assigment.dto";
import { AssignStudentDto } from "./dtos/assign-student.dto";
import { UnassignStudentDto } from "./dtos/unassigne-student.dto";
import { AssignCourseDto } from "./dtos/assign-course.dto";
import { UnassignCourseDto } from "./dtos/unassign-class.dto";
import { AssignSkillDto } from "./dtos/assign-skill.dto";
import { UnassignSkillDto } from "./dtos/unassign-skill.dto";

@Injectable()
export class SchoolAssigmentManagerApiService {
  constructor(
    private assigmentManagerService: AssigmentManagerService,
    private assignmentDetailsService: AssignmentDetailsManagerService
  ) {}

  async getAssigmentList(school_id: string): Promise<Assigment[]> {
    return this.assigmentManagerService.getList(school_id);
  }

  async getAssigment(id: string): Promise<Assigment> {
    return this.assigmentManagerService.getAssigment(id);
  }

  async createAssigment(school_id: string, dto: CreateAssigmentDto): Promise<Assigment> {
    return this.assigmentManagerService.create(school_id, dto);
  }

  async updateAssigment(id: string, dto: UpdateAssigmentDto): Promise<MessageDto> {
    this.assigmentManagerService.update(id, dto);
    return new MessageDto("assigment udpated");
  }

  async removeAssigment(id: string): Promise<MessageDto> {
    this.assigmentManagerService.remove(id);
    return new MessageDto("assigment removed");
  }

  async assignLesson(id: string, dto: AssignLessonDto): Promise<MessageDto> {
    return this.assignmentDetailsService.assignLesson(id, dto);
  }

  async assignTask(id: string, dto: AssignTaskDto): Promise<MessageDto> {
    return this.assignmentDetailsService.assignTask(id, dto);
  }

  async assignClass(id: string, dto: AssignClassDto): Promise<MessageDto> {
    return this.assignmentDetailsService.assignClass(id, dto);
  }

  async unassigneClass(id: string, dto: UnassignClassDto): Promise<MessageDto> {
    return this.assignmentDetailsService.unassigneClass(id, dto);
  }

  async unassigneStudent(id: string, dto: UnassignStudentDto): Promise<MessageDto> {
    return this.assignmentDetailsService.assignStudent(id, dto);
  }

  async assignStudent(id: string, dto: AssignStudentDto): Promise<MessageDto> {
    return this.assignmentDetailsService.unassignStudent(id, dto);
  }

  async unassigneCourse(id: string, dto: UnassignCourseDto): Promise<MessageDto> {
    return this.assignmentDetailsService.unassignCourse(id, dto);
  }

  async assignCourse(id: string, dto: AssignCourseDto): Promise<MessageDto> {
    return this.assignmentDetailsService.assignCourse(id, dto);
  }

  async unassigneSkill(id: string, dto: UnassignSkillDto): Promise<MessageDto> {
    return this.assignmentDetailsService.unassigneSkill(id, dto);
  }

  async assignSkill(id: string, dto: AssignSkillDto): Promise<MessageDto> {
    return this.assignmentDetailsService.assignSkill(id, dto);
  }
}
