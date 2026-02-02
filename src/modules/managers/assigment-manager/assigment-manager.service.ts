import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { CreateAssigmentDto } from "../../apis/manager-api/school-assigment-manager-api/dtos/create-assigment.dto";
import { UpdateAssigmentDto } from "../../apis/manager-api/school-assigment-manager-api/dtos/update-assigment.dto";
import { Assigment } from "../../tenanted/assigment/assigment.entity";
import { AssigmentService } from "../../tenanted/assigment/assigment.service";
import { SchoolService } from "../../tenanted/school/school.service";
import { SchoolClassManagerService } from "../school-class-manager/school-class-manager.service";
import { StudentService } from "../../tenanted/student/student.service";
import { In } from "typeorm";
import { ClassService } from "../../tenanted/class/class.service";
import { SkillService } from "../../tenanted/skills/skill.service";

@Injectable()
export class AssigmentManagerService {
  constructor(
    private studentService: StudentService,
    private assigmentService: AssigmentService,
    private schoolService: SchoolService,
    private skillService: SkillService,
    private classService: ClassService
  ) {}

  async getList(school_id: string): Promise<Assigment[]> {
    return this.assigmentService.find({ school: { id: school_id } }, { assignee_classes: true, course: true });
  }

  async getAssigment(id: string): Promise<Assigment> {
    const assigment = await this.assigmentService.findOne({
      where: { id },
      relations: {
        assignee_classes: true,
        skill_tags: true,
        course: true,
      },
    });
    if (!assigment) throw new NotFoundException(`assigment doesn't exist`);
    return assigment;
  }

  async create(
    school_id: string,
    { classes = [], students = [], skill_tags = [], ...dto }: CreateAssigmentDto
  ): Promise<Assigment> {
    if ((classes && students.length) || (!classes && !students.length)) {
      throw new ConflictException("must be one field students or class_id");
    }
    const school = await this.schoolService.findOne({
      where: { id: school_id },
      relations: { assigments: true },
    });

    if (!school) throw new NotFoundException(`school doesn't exist`);

    const skillTags = skill_tags.length && (await this.skillService.find({ id: In(skill_tags) }));
    const schoolClasses = classes.length && (await this.classService.find({ id: In(classes) }));
    const schoolStudents = students.length && (await this.studentService.find({ id: In(students) }));

    const assigment = await this.assigmentService.create({
      ...dto,
      school: school,
      skill_tags: skill_tags.length ? skillTags : undefined,
      assignee_classes: classes.length ? schoolClasses : undefined,
      assignee_students: students.length ? schoolStudents : undefined,
    });

    return assigment;
  }

  async update(id: string, { skill_tags, ...dto }: UpdateAssigmentDto): Promise<void> {
    const assigment = await this.getAssigment(id);
    await this.assigmentService.update(id, dto);

    const skillTags = skill_tags.length && (await this.skillService.find({ id: In(skill_tags) }));
    assigment.skill_tags = skillTags;

    await this.assigmentService.repository.save(assigment);
  }

  async remove(id: string): Promise<void> {
    await this.getAssigment(id);
    await this.assigmentService.remove(id);
  }
}
