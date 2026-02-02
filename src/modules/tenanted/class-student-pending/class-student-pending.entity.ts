import { Column, Entity, ManyToOne, OneToMany } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Student } from "../student/student.entity";
import { Class } from "../class/class.entity";

const ALIAS = "class-student-pending";

@Entity({ name: ALIAS })
export class ClassStudentPending extends BaseEntity {
  @ManyToOne(() => Student, (student) => student.pendings)
  student: Student;

  @ManyToOne(() => Class, (schoolClass) => schoolClass.pendings)
  class: Class;
}
