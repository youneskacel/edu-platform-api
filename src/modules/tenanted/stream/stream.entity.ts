import { Column, Entity, JoinTable, ManyToMany } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Student } from "../student/student.entity";

const ALIAS = "stream";

@Entity({ name: ALIAS })
export class Stream extends BaseEntity {
  @Column({ type: "boolean", default: true })
  active: boolean;

  @Column({ type: "varchar", unique: true })
  name: string;

  @Column({ type: "varchar" })
  description: string;

  @Column({ type: "varchar" })
  accessKey: string;

  @ManyToMany(() => Student, (student) => student.streams, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinTable({ name: "stream-students" })
  students: Student[];
}
