import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Patch,
  Post,
  Query,
  Req,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiHeader,
  ApiInternalServerErrorResponse,
  ApiTags,
} from "@nestjs/swagger";

import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";
import { LoginedUser } from "../../auth/interfaces/logined-user.interface";
import { AuthManagerService } from "../../managers/auth-manager/auth-manager.service";
import { User } from "../../tenanted/user/user.entity";
import { MessageDto } from "../../utils/dtos/message.dto";
import { RequestWithMeta } from "../../utils/interfaces/request-with-meta.interface";
import { ParseImagePipe } from "../../utils/parser/parse-image.pipe";
import { FILE_SCHEMA } from "../../utils/swagger/file-schema.swagger";
import { ResetPasswordDto } from "./dtos/reset-password.dto";
import { SignigRequestDto } from "./dtos/signin-request.dto";
import { SignupRequestDto } from "./dtos/signup-request.dto";
import { SubmitPasswordDto } from "./dtos/submit-password.dto";
import { UpdateProfileDto } from "./dtos/update-profile.dto";
import { UpdateStudentProfileDto } from "./dtos/update-student-profile.dto";
import { StudentAuthManagerService } from "../../managers/student-auth-manager/student-auth-manager.service";
import { AuthGoogleManagerService } from "../../managers/auth-google-manager/auth-google-manager.service";
import { AuthGoogleRequestDto } from "./dtos/auth-google.dto";

@ApiTags("Auth API")
@ApiHeader({ name: "x-tenant-id" })
@UseInterceptors(ClassSerializerInterceptor)
@Controller("auth")
export class AuthUserApiController {
  constructor(
    private authManagerService: AuthManagerService,
    private studentAuthManagerService: StudentAuthManagerService,
    private googleAuthManagerService: AuthGoogleManagerService
  ) {}

  @Post("signin")
  async signin(@Body() dto: SignigRequestDto): Promise<LoginedUser> {
    return this.authManagerService.login(dto);
  }

  @Post("signup")
  async singup(@Body() dto: SignupRequestDto, @Request() request: RequestWithMeta): Promise<LoginedUser> {
    return this.authManagerService.register(dto, request.org_id);
  }

  @Post("google-signin")
  async signinWithGoogle(@Body() dto: AuthGoogleRequestDto): Promise<LoginedUser> {
    return this.googleAuthManagerService.login(dto);
  }

  @Post("google-signup")
  async singupWithGoogle(@Body() dto: AuthGoogleRequestDto): Promise<LoginedUser> {
    const user = await this.googleAuthManagerService.register(dto);
    return this.authManagerService.registerWithGoogle(user);
  }

  @Post("reset-password")
  async resetPassord(@Body() dto: ResetPasswordDto, @Request() request: RequestWithMeta): Promise<MessageDto> {
    return this.authManagerService.resetPassword(dto, request.org_name);
  }

  @Post("submit-password")
  async sumbitPassword(@Body() dto: SubmitPasswordDto): Promise<MessageDto> {
    return this.authManagerService.submitPassword(dto.id, dto.password);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get("profile")
  async getProfile(@Request() request: RequestWithMeta): Promise<User> {
    const user = await this.authManagerService.getProfile(request.user as User);

    return user;
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch("student/profile")
  async udpateStudentProfile(
    @Request() request: RequestWithMeta,
    @Body() dto: UpdateStudentProfileDto
  ): Promise<MessageDto> {
    return this.studentAuthManagerService.updateProfile(request.user.studentID, dto);
  }

  @Patch("student/profile/avatar")
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async udpateStudentProfileAvatar(
    @UploadedFile(new ParseImagePipe(200_000))
    file: Express.Multer.File,
    @Req() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.studentAuthManagerService.updateAvatar(request.user.studentID, file, request.org_id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch("profile")
  async udpateProfile(@Request() request: RequestWithMeta, @Body() dto: UpdateProfileDto): Promise<MessageDto> {
    return this.authManagerService.updateProfile(request.user as User, dto);
  }

  @Patch("profile/avatar")
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiConsumes("multipart/form-data")
  @ApiBody(FILE_SCHEMA)
  @UseInterceptors(FileInterceptor("file"))
  @ApiInternalServerErrorResponse({ description: "Something went wrong" })
  async udpateProfileAvatar(
    @UploadedFile(new ParseImagePipe(1_000_000))
    file: Express.Multer.File,
    @Req() request: RequestWithMeta
  ): Promise<MessageDto> {
    return this.authManagerService.updateAvatar(request.user.id, file, request.org_id);
  }
}
