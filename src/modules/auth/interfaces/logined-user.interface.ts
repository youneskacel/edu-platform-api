import { User } from "../../tenanted/user/user.entity";

export interface LoginedUser {
  user: User;
  access_token: string;
}
