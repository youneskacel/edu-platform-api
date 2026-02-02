/** @format */

import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { CourseProgress } from "../course-progress/course-progress.entity";
import { Lesson } from "../lesson/lesson.entity";
import { LessonContentValidator } from "../lesson-content-validator/lesson-content-validator.entity";
import { User } from "../user/user.entity";
import { LessonContentComplexity } from "./enums/lesson-content-complexity.enums";
import { LessonContentType } from "./enums/lesson-content-type.enums";

const ALIAS = "lessons-contents";

@Entity({ name: ALIAS })
export class LessonContent extends BaseEntity {
  @Column({
    type: "enum",
    enum: LessonContentType,
    default: LessonContentType.Editable,
  })
  type: LessonContentType;

  @Column({ type: "varchar", nullable: true })
  slug: string;

  @Column({ type: "varchar", nullable: true })
  title: string;

  @Column({ type: "varchar", nullable: true })
  description: string;

  @Column({ type: "varchar", nullable: true })
  cover: string;

  @Column({
    type: "enum",
    enum: LessonContentComplexity,
    default: LessonContentComplexity.Beginner,
  })
  complexity: LessonContentComplexity;

  @Column({ type: "json", nullable: true })
  body: Record<string, unknown>;

  @Column({ type: "boolean", default: false })
  active: boolean;

  @Column({ type: "boolean", default: true })
  draft: boolean;

  @Column({ type: "varchar", nullable: true })
  solution_body: string;

  @Column({ type: "varchar", nullable: true })
  preload_body: string;

  @Column({ type: "varchar", array: true, default: [] })
  tags: string[];

  @Column({ type: "json", nullable: true, default: {} })
  meta: { [key: string]: string | number };

  @OneToMany(() => LessonContentValidator, (validator) => validator.lesson_content)
  validations: LessonContentValidator[];

  @ManyToOne(() => User, (user) => user.lesson_contents)
  creator: User;

  @ManyToOne(() => Lesson, (lesson) => lesson.contents, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  lesson: Lesson;

  @ManyToMany(() => CourseProgress, (progress) => progress.completed_chalanges, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable({ name: "progress_lesson_complete" })
  progress: CourseProgress[];
}
