import { Injectable } from "@nestjs/common";

import { UsersManagerService } from "../../../managers/users-manager/users-managers.service";
import { User } from "../../../tenanted/user/user.entity";

@Injectable()
export class StudentTeachersApiService {
  constructor(private usersManagerService: UsersManagerService) {}

  async getMyTeachers(student_id: string): Promise<User[]> {
    return [];
    // return this.usersManagerService.getClassmates(student_id);
  }
}
