import { Injectable } from "@nestjs/common";

import { S3Service } from "../../../../providers/s3/s3.service";
import { Organization } from "../../../core/organization/organization.entity";
import { OrganizationService } from "../../../core/organization/organization.service";
import { OrganizationContact } from "../../../core/organization-contact/organization-contact.entity";
import { OrganizationCustomization } from "../../../core/organization-customization/organization-customization.entity";
import { OrganizationSetting } from "../../../core/organization-setting/organization-setting.entity";
import { OrganizationManagerService } from "../../../managers/organization-manager/organization-manager.service";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { PageDto } from "../../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../../utils/dtos/page-option.dto";
import { UpdateOrganizationDto } from "./dtos/update-organization.dto";
import { UpdateOrgContactDto } from "./dtos/update-organization-contact.dto";
import { UpdateOrgCustomDto } from "./dtos/update-organization-customization.dto";
import { UpdateOrgSettingDto } from "./dtos/update-organization-setting.dto";
import path = require("path");
import { EventEmitter2 } from "@nestjs/event-emitter";

import { ApplicationEventEnum } from "../../../managers/users-manager/enums/application-event ";
import { ORG_PATH } from "../../../utils/pathes/s3";

@Injectable()
export class OrganizationApiService {
  constructor(
    private organizationManagerService: OrganizationManagerService,
    private organizationService: OrganizationService,
    private readonly eventEmitter: EventEmitter2,
    private s3Service: S3Service
  ) {}

  async updateAvatar(id: string, { originalname, buffer }: Express.Multer.File): Promise<MessageDto> {
    const org = await this.organizationManagerService.getOrganization(id);
    const oldFilePath = org.avatar ? `${ORG_PATH.root(id)}/${path.basename(org.avatar)}` : "";
    const newFilePath = `${ORG_PATH.root(id)}/avatar_${Date.now()}_${path.extname(originalname)}`;
    const avatar = await this.s3Service.uploadFile(newFilePath, buffer);

    await this.organizationService.update(id, { avatar });
    if (org.avatar) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar updated");
  }

  async updateCover(id: string, file: Express.Multer.File): Promise<MessageDto> {
    const org = await this.organizationManagerService.getOrganization(id);
    const oldFilePath = org.cover ? `${ORG_PATH.root(id)}/${path.basename(org.cover)}` : "";
    const newFilePath = `${ORG_PATH.root(id)}/cover_${Date.now()}_${path.extname(file.originalname)}`;
    const cover = await this.s3Service.uploadFile(newFilePath, file.buffer);

    await this.organizationService.update(id, { cover });
    if (org.cover) this.eventEmitter.emit(ApplicationEventEnum.REMOVE_FILE, oldFilePath);
    return new MessageDto("avatar updated");
  }

  async getOrganization(id: string): Promise<Organization> {
    return this.organizationService.findOne({ where: { id } });
  }

  async updateOrganization(dto: UpdateOrganizationDto, org_id: string): Promise<MessageDto> {
    await this.organizationService.update(org_id, dto);
    return new MessageDto("organization updated");
  }

  async getOrgCustomization(org_id: string): Promise<OrganizationCustomization> {
    return this.organizationManagerService.getCustomization(org_id);
  }

  async updateOrgCustomization(org_id: string, dto: UpdateOrgCustomDto): Promise<MessageDto> {
    return this.organizationManagerService.updateCustomization(org_id, dto);
  }

  async getOrgSetting(org_id: string): Promise<OrganizationSetting> {
    return this.organizationManagerService.getSetting(org_id);
  }

  async updateOrgSetting(org_id: string, dto: UpdateOrgSettingDto): Promise<MessageDto> {
    return this.organizationManagerService.updateSetting(org_id, dto);
  }

  async getOrgContact(org_id: string): Promise<OrganizationContact> {
    return this.organizationManagerService.getContact(org_id);
  }

  async updateOrgContact(org_id: string, dto: UpdateOrgContactDto): Promise<MessageDto> {
    return this.organizationManagerService.updateContact(org_id, dto);
  }

  async getOrganizationList(pageOptionsDto: PageOptionsDto): Promise<PageDto<Organization>> {
    return this.organizationManagerService.getOrganizationList(pageOptionsDto);
  }
}
