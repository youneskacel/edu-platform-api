import { Injectable, NotFoundException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

import { User } from "../tenanted/user/user.entity";
import { UserService } from "../tenanted/user/user.service";
import { AuthPasswordsService } from "./auth-password.service";
import { LoginedUser } from "./interfaces/logined-user.interface";

@Injectable()
export class AuthService {
  constructor(
    private authPasswordService: AuthPasswordsService,
    private userService: UserService,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, pass: string): Promise<User | null> {
    const user = await this.userService.findOne({ where: { email }, relations: { student_profile: true } });
    if (user && (await this.authPasswordService.comparePasswords(pass, user.password)) && user.active) {
      return user;
    }
    return undefined;
  }

  async buildAuthorizedResponse(user: User): Promise<LoginedUser> {
    return {
      user: user,
      access_token: this.jwtService.sign({
        userId: user.id,
        studentID: user.student_profile.id,
        email: user.email,
        role: user.role,
      }),
    };
  }

  async login(email: string, pass: string): Promise<LoginedUser> {
    const user = await this.validateUser(email, pass);
    if (!user) {
      throw new NotFoundException(`user or tenant data invalid`);
    }
    return this.buildAuthorizedResponse(user);
  }
}
