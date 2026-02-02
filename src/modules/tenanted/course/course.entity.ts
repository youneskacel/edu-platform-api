/** @format */

import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Class } from "../class/class.entity";
import { CourseAuthor } from "../course-authors/course-authors.entity";
import { CourseCertificate } from "../course-certificate/course-certificate.entity";
import { CourseLike } from "../course-like/course-like.entity";
import { CourseRating } from "../course-rating/course-rating.entity";
import { CourseUnit } from "../course-unit/course-unit.entity";
import { School } from "../school/school.entity";
import { CourseLevel } from "./enums/course-level.enum";
import { Assigment } from "../assigment/assigment.entity";
import { Student } from "../student/student.entity"

const ALIAS = "courses";

@Entity({ name: ALIAS })
export class Course extends BaseEntity {
  @Column({ type: "boolean", default: true })
  active: boolean;

  @Column({ type: "boolean", default: false })
  public: boolean;

  @Column({ type: "boolean", default: true })
  draft: boolean;

  @Column({ type: "varchar" })
  name: string;

  @Column({ type: "money" })
  price: string;

  @Column({ type: "enum", enum: CourseLevel, default: CourseLevel.Beginner })
  level: CourseLevel;

  @Column({ type: "varchar", nullable: true })
  description: string;

  @Column({ type: "varchar", nullable: true })
  cover: string;

  @Column({ type: "varchar", nullable: true })
  preview: string;

  @OneToMany(() => CourseAuthor, (author) => author.course, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  authors: CourseAuthor[];

  @ManyToMany(() => School, (school) => school.courses, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable()
  schools: School[];

  @ManyToMany(() => Class, (cleasses) => cleasses.courses, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable()
  classes: Class[];

  @ManyToMany(() => CourseUnit, (courseUnit) => courseUnit.courses, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable()
  units: CourseUnit[];

  @ManyToOne(() => CourseCertificate, (certificate) => certificate.courses, { onDelete: "CASCADE" })
  certificate: CourseCertificate;

  @OneToMany(() => CourseLike, (courseLike) => courseLike.course, { onDelete: "CASCADE" })
  likes: CourseLike[];

  @OneToMany(() => Assigment, (assigments) => assigments.course, { onDelete: "CASCADE" })
  assigments: Assigment[];

  @OneToMany(() => CourseRating, (ratings) => ratings.course, { onDelete: "CASCADE" })
  ratings: CourseRating[];

  @OneToMany(() => Student, (student) => student.course)
  students: Student[]
}
