import { Exclude } from "class-transformer";
import { Column, Entity, JoinColumn, ManyToMany, OneToMany, OneToOne } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Assigment } from "../assigment/assigment.entity";
import { Class } from "../class/class.entity";
import { Course } from "../course/course.entity";
import { Lesson } from "../lesson/lesson.entity";
import { LessonContent } from "../lesson-content/lesson-content.entity";
import { School } from "../school/school.entity";
import { Student } from "../student/student.entity";
import { Role } from "./enums/role.enum";

const ALIAS = "users";

@Entity({ name: ALIAS })
export class User extends BaseEntity {
  @Column({ type: "varchar", unique: true })
  email: string;

  @Column({ type: "enum", enum: Role, default: Role.Manager })
  role: Role;

  @Exclude()
  @Column({ type: "varchar", nullable: true })
  password: string;

  @Column({ type: "varchar", nullable: true })
  first_name: string;

  @Column({ type: "varchar", nullable: true })
  avatar: string;

  @Column({ type: "varchar", nullable: true })
  last_name: string;

  @Column({ type: "boolean", default: false })
  verified: boolean;

  @Column({ type: "boolean", default: true })
  active: boolean;

  @ManyToMany(() => School, (school) => school.teachers)
  schools: School[];

  @ManyToMany(() => Course, (course) => course.authors)
  courses: Course[];

  @ManyToMany(() => Class, (student) => student.mentors)
  classes: Class[];

  @ManyToMany(() => Lesson, (lesson) => lesson.authors)
  lessons: Lesson[];

  @OneToMany(() => Assigment, (assigment) => assigment.creator)
  assigments: Assigment[];

  @OneToMany(() => LessonContent, (content) => content.creator)
  lesson_contents: LessonContent[];

  @OneToOne(() => Student, (student) => student.account, { onDelete: "CASCADE", onUpdate: "CASCADE" })
  @JoinColumn()
  student_profile: Student;
}
