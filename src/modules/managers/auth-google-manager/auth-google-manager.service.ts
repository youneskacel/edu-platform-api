import { google } from "googleapis";
import { ConflictException, Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";

import path = require("path");

import { S3Service } from "../../../providers/s3/s3.service";
import { AuthService } from "../../auth/auth.service";
import { LoginedUser } from "../../auth/interfaces/logined-user.interface";
import { UserService } from "../../tenanted/user/user.service";
import { MessageDto } from "../../utils/dtos/message.dto";
import { ORG_PATH } from "../../utils/pathes/s3";
import { ApplicationEventEnum } from "../users-manager/enums/application-event ";
import { AuthGoogleRequestDto } from "../../apis/auth-api/dtos/auth-google.dto";
import { GoogleAuthService } from "../../../providers/google-auth/google-auth.service";
import { User } from "../../tenanted/user/user.entity";
import { StudentService } from "../../tenanted/student/student.service";

@Injectable()
export class AuthGoogleManagerService {
  constructor(
    private userService: UserService,
    private authService: AuthService,
    private eventEmitter: EventEmitter2,
		private googleAuthService: GoogleAuthService,
		private studentService: StudentService,
    private s3Service: S3Service
  ) {}

  async login(dto: AuthGoogleRequestDto): Promise<LoginedUser> {
    const { email } = await this.googleAuthService.authenticate(dto.auth_token);

    const user = await this.userService.findOne({ where: { email }, relations: { student_profile: true } });

    return this.authService.buildAuthorizedResponse(user);
  }

  async register(dto: AuthGoogleRequestDto): Promise<User> {
    const { email } = await this.googleAuthService.authenticate(dto.auth_token);

    const user = await this.userService.findOne({ where: { email } });

    if (user) {
      throw new ConflictException("User already exist");
		}
		
		const studentProfile = await this.studentService.create({});

    const newUser = await this.userService.create({ email, student_profile: studentProfile });

    return newUser;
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
