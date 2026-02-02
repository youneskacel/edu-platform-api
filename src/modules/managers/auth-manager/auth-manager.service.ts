import { ConflictException, Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";

import path = require("path");

import { adjectives, animals, colors, uniqueNamesGenerator } from "unique-names-generator";

import { S3Service } from "../../../providers/s3/s3.service";
import { ResetPasswordDto } from "../../apis/auth-api/dtos/reset-password.dto";
import { SignigRequestDto } from "../../apis/auth-api/dtos/signin-request.dto";
import { SignupRequestDto } from "../../apis/auth-api/dtos/signup-request.dto";
import { UpdateProfileDto } from "../../apis/auth-api/dtos/update-profile.dto";
import { AuthService } from "../../auth/auth.service";
import { AuthPasswordsService } from "../../auth/auth-password.service";
import { LoginedUser } from "../../auth/interfaces/logined-user.interface";
import { Role } from "../../tenanted/user/enums/role.enum";
import { User } from "../../tenanted/user/user.entity";
import { UserService } from "../../tenanted/user/user.service";
import { MessageDto } from "../../utils/dtos/message.dto";
import { ORG_PATH } from "../../utils/pathes/s3";
import { OrganizationManagerService } from "../organization-manager/organization-manager.service";
import { SchoolClassManagerService } from "../school-class-manager/school-class-manager.service";
import { SchoolMangerService } from "../school-manager/school-manager.service";
import { UserResetPasswordManagerService } from "../user-reset-password-manager/user-reset-password-manager.service";
import { ApplicationEventEnum } from "../users-manager/enums/application-event ";
import { UsersManagerService } from "../users-manager/users-managers.service";

@Injectable()
export class AuthManagerService {
  constructor(
    private userService: UserService,
    private authService: AuthService,
    private authPasswordService: AuthPasswordsService,
    private eventEmitter: EventEmitter2,
    private s3Service: S3Service,
    private userResetPassword: UserResetPasswordManagerService,
    private organizationManagerService: OrganizationManagerService,
    private schoolManager: SchoolMangerService,
    private schoolClassManagerService: SchoolClassManagerService,
    private usersManagerService: UsersManagerService
  ) {}

  async login(dto: SignigRequestDto): Promise<LoginedUser> {
    return this.authService.login(dto.email, dto.password);
  }

  async register(dto: SignupRequestDto, org_id: string): Promise<LoginedUser> {
    const ownerExist = await this.userService.findOne({
      where: { role: Role.Owner },
    });
    const orgSetting = await this.organizationManagerService.getSetting(org_id);
    if (ownerExist && orgSetting && orgSetting.invite_only) {
      throw new ConflictException("Organization already has owner and not public");
    }

    const user = await this.usersManagerService.createUser({
      ...dto,
      role: ownerExist ? Role.Manager : Role.Owner,
    });

    if (ownerExist) {
      const school = await this.schoolManager.create({
        name: uniqueNamesGenerator({ dictionaries: [adjectives, colors, animals] }),
        zip: null,
        type: null,
        city: null,
        country: null,
      });
      await this.schoolClassManagerService.createClass(school.id, {
        name: uniqueNamesGenerator({ dictionaries: [adjectives, colors, animals] }),
        description: "",
        cover: "",
      });
      await this.schoolManager.addTeacher(school.id, { user_id: user.id });
    }
    this.eventEmitter.emit(ApplicationEventEnum.CREATE_ORG, user.email);
    return this.authService.buildAuthorizedResponse(user);
  }

  async registerWithGoogle(user: User): Promise<LoginedUser> {
    const school = await this.schoolManager.create({
      name: uniqueNamesGenerator({ dictionaries: [adjectives, colors, animals] }),
      zip: null,
      type: null,
      city: null,
      country: null,
    });
    await this.schoolClassManagerService.createClass(school.id, {
      name: uniqueNamesGenerator({ dictionaries: [adjectives, colors, animals] }),
      description: "",
      cover: "",
    });
    await this.schoolManager.addTeacher(school.id, { user_id: user.id });
    this.eventEmitter.emit(ApplicationEventEnum.CREATE_ORG, user.email);
    return this.authService.buildAuthorizedResponse(user);
  }

  async getProfile(dto: User): Promise<User> {
    return await this.userService.findOne({ where: { id: dto.id }, relations: { student_profile: true } });
  }

  async resetPassword(dto: ResetPasswordDto, org_id: string): Promise<MessageDto> {
    const user = await this.userService.findOne({ where: { email: dto.email } });
    if (!user) return new MessageDto("reset email sended");
    const reset = await this.userResetPassword.createResetPassword(user);
    this.eventEmitter.emit(ApplicationEventEnum.RESET_STUDENT_PASSWORD, user.email, reset.id, org_id);
    return new MessageDto("reset password sent");
  }

  async submitPassword(id: string, unprotected_password: string): Promise<MessageDto> {
    const { user } = await this.userResetPassword.getResetPassord(id);
    const password = await this.authPasswordService.getHashedPassword(unprotected_password);
    await this.userService.update(user.id, { password });
    return new MessageDto("password udpated");
  }

  async updateProfile(user: User, dto: UpdateProfileDto): Promise<MessageDto> {
    await this.userService.update(user.id, dto);
    return new MessageDto("profile updated");
  }

  async updateAvatar(id: string, { originalname, buffer }: Express.Multer.File, org_id: string): Promise<MessageDto> {
    const user = await this.userService.findOne({ where: { id } });
    const oldFilePath = `${ORG_PATH.users(org_id)}/${user.id}/avatar${path.basename(user.avatar || "")}`;
    const newFilePath = `${ORG_PATH.users(org_id)}/${user.id}/${Date.now()}_avatar${path.extname(originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.userService.update(id, { avatar });
    if (user.avatar) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar updated");
  }
}
