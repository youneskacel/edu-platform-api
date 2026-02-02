import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { omit } from "lodash";

import { CreateMemberDto } from "../../apis/admin-api/user-api/dtos/create-member.dto";
import { UpdateMemberDto } from "../../apis/admin-api/user-api/dtos/update-member.dto";
import { UserOptionDto } from "../../apis/admin-api/user-api/dtos/user-options.dto";
import { SignupRequestDto } from "../../apis/auth-api/dtos/signup-request.dto";
import { AuthPasswordsService } from "../../auth/auth-password.service";
import { User } from "../../tenanted/user/user.entity";
import { UserService } from "../../tenanted/user/user.service";
import { PageDto } from "../../utils/dtos/page.dto";
import { StudentService } from "../../tenanted/student/student.service";
import _ = require("lodash");

@Injectable()
export class UsersManagerService {
  constructor(
    private passwordService: AuthPasswordsService,
    private userService: UserService,
    private studentService: StudentService
  ) {}

  async createUser({ password, ...dto }: SignupRequestDto): Promise<User> {
    const user = await this.userService.findOne({ where: { email: dto.email } });
    if (user) {
      throw new ConflictException("user already exist");
    }
    const studentProfile = await this.studentService.create(omit(dto, ["email", "role", "password"]));
    const hash = await this.passwordService.getHashedPassword(password);

    return await this.userService.create({
      ...dto,
      password: hash,
      verified: true,
      student_profile: studentProfile,
    });
  }

  async getUser(id: string): Promise<User> {
    const user = await this.userService.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`user doesn't exist`);
    return user;
  }

  async updateOrgMember(id: string, dto: UpdateMemberDto | { avatar: string }): Promise<void> {
    await this.userService.update(id, dto);
  }

  async createUserWithoutPassword(dto: CreateMemberDto): Promise<User> {
    const user = await this.userService.findOne({
      where: { email: dto.email },
    });
		if (user) throw new ConflictException(`${dto.email} already exist`);
		const student_profile = await this.studentService.create(_.omit(dto, ["email"]));
		return await this.userService.create({
			...dto,
			student_profile
		});
  }

  async updatePassword(user_id: string, password: string): Promise<void> {
    const hash = await this.passwordService.getHashedPassword(password);
    await this.userService.update(user_id, { password: hash, verified: true });
  }

  async getUsers(dto: UserOptionDto): Promise<PageDto<User>> {
    return this.userService.getUsers(dto);
  }

  async deleteAccount(id: string): Promise<void> {
    await this.userService.remove(id);
  }
}
