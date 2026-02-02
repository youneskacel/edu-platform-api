import { Column, Entity, OneToOne } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Organization } from "../organization/organization.entity";

const ALIAS = "organization-customization";

@Entity({ name: ALIAS })
export class OrganizationCustomization extends BaseEntity {
  @Column({ type: "varchar", nullable: true })
  description: string;

  @Column({ type: "text", nullable: true })
  welcome_message: string;

  @Column({ type: "json", nullable: true, default: {} })
  theme: { [key: string]: string | number };

  @Column({ type: "varchar", nullable: true })
  custom_group_name: string;

  @OneToOne(() => Organization, (organization) => organization.customization)
  organization: Organization;
}
