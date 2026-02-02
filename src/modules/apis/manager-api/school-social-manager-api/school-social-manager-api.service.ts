import { Injectable } from "@nestjs/common";

import { SchoolSocialManagerService } from "../../../managers/school-social-manager/school-social-manager.service";
import { SchoolSocial } from "../../../tenanted/school-social/school-social.entity";
import { MessageDto } from "../../../utils/dtos/message.dto";
import { CreateSchoolSocialDto } from "./dtos/create-school-social.dto";
import { UpdateSchoolSocialDto } from "./dtos/update-school-social.dto";

@Injectable()
export class SchoolSocialManagerApiService {
  constructor(private schoolSocialMangerService: SchoolSocialManagerService) {}

  async createSocialLink(school_id: string, dto: CreateSchoolSocialDto): Promise<SchoolSocial> {
    return this.schoolSocialMangerService.createSocialLink(school_id, dto);
  }
  async updateSocialLink(school_id: string, social_id: string, dto: UpdateSchoolSocialDto): Promise<MessageDto> {
    return this.schoolSocialMangerService.updateSocialLink(social_id, dto);
  }
  async deleteSocialLink(school_id: string, social_id: string): Promise<MessageDto> {
    return this.schoolSocialMangerService.deleteSocialLink(school_id, social_id);
  }
}
