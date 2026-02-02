import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";

import { CreateStudentDto } from "../../apis/manager-api/school-student-manager-api/dtos/create-student.dto";
import { UpdateStudentDto } from "../../apis/manager-api/school-student-manager-api/dtos/update-student.dto";
import { MyClassmateSearchOptions } from "../../apis/student-api/student-classmate-api/dtos/my-courses-search-options.dto";
import { Student } from "../../tenanted/student/student.entity";
import { StudentService } from "../../tenanted/student/student.service";
import { PageDto } from "../../utils/dtos/page.dto";

@Injectable()
export class StudentManagerService {
  constructor(private studentService: StudentService) {}

  async getStudent(id: string): Promise<Student> {
    const student = await this.studentService.findOne({
      where: { id },
      relations: { account: true },
    });
    if (!student) throw new NotFoundException("student doesn't exist");
    return student;
  }

  async getClassmates(id: string, dto: MyClassmateSearchOptions): Promise<PageDto<Student>> {
    return this.studentService.getClassmates(id, dto);
  }

  async createStudent(dto: CreateStudentDto): Promise<Student> {
    return this.studentService.create({ ...dto, active: true, username: dto.email });
  }

  async updateStudent(id: string, dto: UpdateStudentDto): Promise<void> {
    const student = this.studentService.findOne({ where: { id } });
    if (!student) throw new NotFoundException(`student doesn't exist`);
    await this.studentService.update(id, dto);
  }

  async deleteStudent(id: string): Promise<void> {
    await this.studentService.remove(id);
  }
}
