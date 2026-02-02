import { Column, Entity, OneToOne } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Organization } from "../organization/organization.entity";

const ALIAS = "organization-contacts";

@Entity({ name: ALIAS })
export class OrganizationContact extends BaseEntity {
  @Column({ type: "varchar", nullable: true })
  email: string;

  @Column({ type: "varchar", nullable: true })
  title: string;

  @Column({ type: "varchar", nullable: true })
  name: string;

  @Column({ type: "varchar", nullable: true })
  phone: string;

  @OneToOne(() => Organization, (organization) => organization.contact)
  organization: Organization;
}
