import { ConflictException, ForbiddenException, Injectable } from "@nestjs/common";

import { MyClassesSearchOptions } from "../../apis/student-api/students-classes-api/dtos/my-class-search-options.dto";
import { Class } from "../../tenanted/class/class.entity";
import { ClassService } from "../../tenanted/class/class.service";
import { StudentService } from "../../tenanted/student/student.service";
import { PageDto } from "../../utils/dtos/page.dto";
import { StudentJoinClassDto } from "../../apis/admin-api/school-api/dtos/join-class.dto";
import { ClassStudentPendingService } from "../../tenanted/class-student-pending/class-student-pending.service";

@Injectable()
export class StudentClassesManagerService {
  constructor(
    private classService: ClassService,
    private studentService: StudentService,
    private classStudentPendingService: ClassStudentPendingService
  ) {}

  async checkClassPermission(student_id: string, class_id: string): Promise<boolean> {
    const schoolClass = await this.classService.findOne({
      where: {
        id: class_id,
        students: { id: student_id },
      },
    });

    if (schoolClass) return true;
  }

  async getClasses(student_id: string, dto: MyClassesSearchOptions): Promise<PageDto<Class>> {
    return this.classService.getByStudent(student_id, dto);
  }

  async getClass(student_id: string, class_id: string): Promise<Class> {
    const permission = await this.checkClassPermission(student_id, class_id);
    if (!permission) throw new ForbiddenException("studen not member of class");
    const schoolClass = await this.classService.getClass(class_id);
    return schoolClass;
  }

  async joinClass(studentID: string, dto: StudentJoinClassDto): Promise<{ status: string; tribe: Class }> {
    const schoolClass = await this.classService.findOne({
      where: {
        setting: { share_token: dto.share_token },
      },
      relations: {
        setting: true,
        students: true,
      },
    });

    if (!schoolClass || schoolClass.setting.share_token !== dto.share_token) {
      throw new ForbiddenException("wrong data");
    }

    const student = await this.studentService.findOne({ where: { id: studentID } });
    const isStudentInClass = schoolClass.students.find((s) => s.id === student.id);

    if (isStudentInClass) {
      throw new ConflictException("student already in class");
    }

    if (!schoolClass.setting.request_join_enable) {
      await this.classStudentPendingService.create({
        student,
        class: schoolClass,
      });

      return {
        status: "pending",
        tribe: null,
      };
    }

    schoolClass.students.push(student);
    await this.classService.repository.save(schoolClass);

    return {
      status: "joined",
      tribe: schoolClass,
    };
  }
}
