import { Column, Entity, JoinColumn, OneToOne } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { OrganizationContact } from "../organization-contact/organization-contact.entity";
import { OrganizationCustomization } from "../organization-customization/organization-customization.entity";
import { OrganizationSetting } from "../organization-setting/organization-setting.entity";

const ALIAS = "organizations";

@Entity({ name: ALIAS })
export class Organization extends BaseEntity {
  @Column({ type: "varchar", nullable: true })
  email: string;

  @Column({ type: "varchar", unique: true })
  name: string;

  @Column({ type: "varchar", default: "" })
  title: string;

  @Column({ type: "varchar", nullable: true })
  address: string;

  @Column({ type: "varchar", nullable: true })
  url: string;

  @Column({ type: "varchar", nullable: true })
  avatar: string;

  @Column({ type: "varchar", nullable: true })
  cover: string;

  @OneToOne(() => OrganizationContact, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn()
  contact: OrganizationContact;

  @OneToOne(() => OrganizationSetting, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn()
  setting: OrganizationSetting;

  @OneToOne(() => OrganizationCustomization, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn()
  customization: OrganizationCustomization;
}
