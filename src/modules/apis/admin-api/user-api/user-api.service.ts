import { ForbiddenException, Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import path = require("path");

import { S3Service } from "../../../../providers/s3/s3.service";
import { InvitationsManagerService } from "../../../managers/invitations-manager/invitations-manager.service";
import { ApplicationEventEnum as Event } from "../../../managers/users-manager/enums/application-event ";
import { UsersManagerService } from "../../../managers/users-manager/users-managers.service";
import { Role } from "../../../tenanted/user/enums/role.enum";
import { User } from "../../../tenanted/user/user.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { ORG_PATH } from "../../../utils/pathes/s3";
import { CreateMemberDto } from "./dtos/create-member.dto";
import { SubmiInviteDto } from "./dtos/submit-invite.dto";
import { UpdateMemberDto } from "./dtos/update-member.dto";
import { UserOptionDto } from "./dtos/user-options.dto";

@Injectable()
export class UserApiService {
  constructor(
    private usersManagerService: UsersManagerService,
    private inviteManagerService: InvitationsManagerService,
    private s3Service: S3Service,
    private readonly eventEmitter: EventEmitter2
  ) {}
  async createMember(dto: CreateMemberDto): Promise<User> {
    return await this.usersManagerService.createUserWithoutPassword(dto);
  }

  async updateAvatar(
    id: string,
    { originalname, buffer }: Express.Multer.File,
    org_id: string,
    initiator_id: string
  ): Promise<MessageDto> {
    await this.checkUserPermissionToAction(id, initiator_id);
    const user = await this.usersManagerService.getUser(id);
    const oldFilePath = `${ORG_PATH.users(org_id)}/${path.basename(user.avatar || "")}`;
    const newFilePath = `${ORG_PATH.users(org_id)}/${id}${path.extname(originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.usersManagerService.updateOrgMember(id, { avatar });
    if (user.avatar) this.eventEmitter.emit(Event.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar udpated");
  }

  async inviteMember(tenant: string, dto: CreateMemberDto): Promise<User> {
    const user = await this.createMember(dto);
    const invite = await this.inviteManagerService.createInvitation(user);
    this.eventEmitter.emit(Event.INVITE_USER, user.email, invite.id, tenant);
    return user;
  }

  async submitInvite(tenant: string, dto: SubmiInviteDto): Promise<MessageDto> {
    const invite = await this.inviteManagerService.getInvitation(dto.inviteId);
    await this.usersManagerService.updatePassword(invite.user.id, dto.password);
    return new MessageDto("invite submited");
  }

  async getMembers(pageOptionsDto: UserOptionDto): Promise<PageDto<User>> {
    return this.usersManagerService.getUsers(pageOptionsDto);
  }

  async getMember(user_id: string): Promise<User> {
    return await this.usersManagerService.getUser(user_id);
  }

  async updateMember(user_id: string, dto: UpdateMemberDto, initiator_id: string): Promise<MessageDto> {
    await this.checkUserPermissionToAction(user_id, initiator_id);
    await this.usersManagerService.updateOrgMember(user_id, dto);
    return new MessageDto("user updated");
  }

  async deleteMemeber(id: string, initiator_id: string): Promise<MessageDto> {
    await this.checkUserPermissionToAction(id, initiator_id);
    const user = await this.usersManagerService.getUser(id);
    await this.usersManagerService.deleteAccount(id);
    this.eventEmitter.emit(Event.ACCOUNT_REMOVED, user.email);
    return new MessageDto("user deleted");
  }

  async checkUserPermissionToAction(user_id: string, initiator_id: string): Promise<void> {
    const user = await this.getMember(user_id);
    const initiator = await this.getMember(initiator_id);
    if (user.role === Role.Owner) throw new ForbiddenException("owner can't be updated by anyone");
    if (user.role === Role.Admin && initiator.role === Role.Admin)
      throw new ForbiddenException("admin can be updated only by owner");
  }
}
