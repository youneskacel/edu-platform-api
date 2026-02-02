import { Column, Entity, OneToOne } from "typeorm";

import { BaseEntity } from "../../utils/base/base.entity";
import { Organization } from "../organization/organization.entity";

const ALIAS = "organization-setting";

@Entity({ name: ALIAS })
export class OrganizationSetting extends BaseEntity {
  @Column({ type: "varchar", default: "en" })
  language: string;

  @Column({ type: "boolean", default: false })
  marketplace_content_allowed: boolean;

  @Column({ type: "boolean", default: false })
  github_login_allowed: boolean;

  @Column({ type: "boolean", default: false })
  google_login_allowed: boolean;

  @Column({ type: "boolean", default: false })
  invite_only: boolean;

  @Column({ type: "boolean", default: false })
  chat_allowed: boolean;

  @Column({ type: "boolean", default: false })
  gallery_allowed: boolean;

  @Column({ type: "boolean", default: false })
  global_gallery_allowed: boolean;

  @OneToOne(() => Organization, (organization) => organization.setting) // specify inverse side as a second parameter
  organization: Organization;
}
