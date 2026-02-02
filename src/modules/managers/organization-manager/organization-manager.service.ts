import { ConflictException, Injectable } from "@nestjs/common";
import { FindOptionsRelations } from "typeorm";

import { UpdateOrgContactDto } from "../../apis/admin-api/organization-api/dtos/update-organization-contact.dto";
import { UpdateOrgCustomDto } from "../../apis/admin-api/organization-api/dtos/update-organization-customization.dto";
import { UpdateOrgSettingDto } from "../../apis/admin-api/organization-api/dtos/update-organization-setting.dto";
import { Organization } from "../../core/organization/organization.entity";
import { OrganizationService } from "../../core/organization/organization.service";
import { OrganizationContact } from "../../core/organization-contact/organization-contact.entity";
import { OrganizationContactService } from "../../core/organization-contact/organization-contact.service";
import { OrganizationCustomization } from "../../core/organization-customization/organization-customization.entity";
import { OrganizationCustomizationService } from "../../core/organization-customization/organization-customization.service";
import { OrganizationSetting } from "../../core/organization-setting/organization-setting.entity";
import { OrganizationSettingService } from "../../core/organization-setting/organization-setting.service";
import { MessageDto } from "../../utils/dtos/message.dto";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";

@Injectable()
export class OrganizationManagerService {
  constructor(
    private orgService: OrganizationService,
    private orgContactService: OrganizationContactService,
    private orgSettingService: OrganizationSettingService,
    private orgCustomService: OrganizationCustomizationService
  ) {}
  async createOrg(name: string): Promise<Organization> {
    const org = await this.orgService.findOne({ where: { name } });
    if (org) throw new ConflictException(`organization ${name} already exist`);
    const contact = await this.orgContactService.create({});
    const setting = await this.orgSettingService.create({});
    const customization = await this.orgCustomService.create({});
    const newOrg = await this.orgService.create({
      name,
      setting,
      customization,
      contact,
    });
    return this.orgService.createTenant(newOrg);
  }

  async getOrganizationList(pageOptionsDto: PageOptionsDto): Promise<PageDto<Organization>> {
    return this.orgService.getOrganizationsList(pageOptionsDto);
  }

  async getCustomization(id: string): Promise<OrganizationCustomization> {
    return this.orgCustomService.findOne({ where: { organization: { id } } });
  }

  async updateCustomization(id: string, dto: UpdateOrgCustomDto): Promise<MessageDto> {
    const org = await this.orgService.findOne({
      where: { id },
      relations: { customization: true },
    });
    await this.orgCustomService.update(org.customization.id, dto);
    return new MessageDto("customization updated");
  }

  async getSetting(id: string): Promise<OrganizationSetting> {
    return this.orgSettingService.findOne({ where: { organization: { id } } });
  }

  async updateSetting(id: string, dto: UpdateOrgSettingDto): Promise<MessageDto> {
    const org = await this.orgService.findOne({
      where: { id },
      relations: { setting: true },
    });
    await this.orgSettingService.update(org.setting.id, dto);
    return new MessageDto("setting updated");
  }

  async getContact(id: string): Promise<OrganizationContact> {
    return this.orgContactService.findOne({ where: { organization: { id } } });
  }

  async updateContact(id: string, dto: UpdateOrgContactDto): Promise<MessageDto> {
    const org = await this.orgService.findOne({
      where: { id },
      relations: { contact: true },
    });
    await this.orgContactService.update(org.contact.id, dto);
    return new MessageDto("contact updated");
  }

  async getOrganization(id: string, relations?: FindOptionsRelations<Organization>): Promise<Organization> {
    return this.orgService.findOne({ where: { id }, relations });
  }
}
