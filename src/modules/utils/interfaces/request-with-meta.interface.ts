import { Request } from "express";

import { User } from "../../tenanted/user/user.entity";

export interface RequestWithMeta extends Request {
  org_id: string;
  org_name: string;
  user: User & { studentID: string };
}
