import { Column, Entity, JoinTable, ManyToMany, OneToMany } from "typeorm"

import { BaseEntity } from "../../utils/base/base.entity";
import { Assigment } from "../assigment/assigment.entity";
import { CourseUnit } from "../course-unit/course-unit.entity";
import { Integration } from "../integration/integration.entity";
import { LessonContent } from "../lesson-content/lesson-content.entity";
import { Skill } from "../skills/skill.entity";
import { User } from "../user/user.entity";
import { Student } from "../student/student.entity"

const ALIAS = "lessons";

@Entity({ name: ALIAS })
export class Lesson extends BaseEntity {
  @Column({ type: "boolean", default: true })
  active: boolean;

  @Column({ type: "boolean", default: true })
  draft: boolean;

  @Column({ type: "varchar" })
  name: string;

  @Column({ type: "varchar", nullable: true })
  description: string;

  @Column("varchar", { array: true, default: [] })
  tips: string[];

  @OneToMany(() => LessonContent, (lessonContent) => lessonContent.lesson, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  contents: LessonContent[];

  @OneToMany(() => Assigment, (assigment) => assigment.lesson)
  assigments: Assigment[];

  @ManyToMany(() => User, (user) => user.lessons, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable()
  authors: User[];

  @Column({ type: "interval", nullable: true })
  duration: string;

  @ManyToMany(() => CourseUnit, (courseUnit) => courseUnit.lessons, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable()
  units: CourseUnit[];

  @ManyToMany(() => Skill, (skill) => skill.lessons)
  skills: Skill[];

  @ManyToMany(() => Integration, (integration) => integration.lessons, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable({ name: "lesson-integrations" })
  integrations: Integration[];

  @OneToMany(() => Student, (student) => student.lesson)
  students: Student[]
}
