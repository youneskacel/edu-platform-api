import { Column, Entity, ManyToMany } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Lesson } from "../lesson/lesson.entity";

const ALIAS = "integration";

@Entity({ name: ALIAS })
export class Integration extends BaseEntity {
  @Column({ type: "varchar" })
  name: string;

  @Column({ type: "varchar", nullable: true })
  head: string;

  @Column({ type: "varchar", nullable: true })
  scripts: string;

  @ManyToMany(() => Lesson, (lesson) => lesson.integrations)
  lessons: Lesson[];
}
