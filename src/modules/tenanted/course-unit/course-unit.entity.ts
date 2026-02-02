import { Column, Entity, ManyToMany, OneToMany } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Course } from "../course/course.entity";
import { Lesson } from "../lesson/lesson.entity";
import { Student } from "../student/student.entity"

const ALIAS = "course_units";

@Entity({ name: ALIAS })
export class CourseUnit extends BaseEntity {
  @Column({ type: "boolean", default: true })
  active: boolean;

  @Column({ type: "varchar" })
  name: string;

  @Column({ type: "varchar", nullable: true })
  avatar: string;

  @Column({ type: "varchar", nullable: true })
  description: string;

  @ManyToMany(() => Course, (course) => course.units, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  courses: Course[];

  @ManyToMany(() => Lesson, (lesson) => lesson.units, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  lessons: Lesson[];

  @OneToMany(() => Student, (student) => student.lesson)
  students: Student[]
}
