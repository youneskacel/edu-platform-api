import { Injectable, NotFoundException } from "@nestjs/common";

import { CreateSchoolSocialDto } from "../../apis/manager-api/school-social-manager-api/dtos/create-school-social.dto";
import { UpdateSchoolSocialDto } from "../../apis/manager-api/school-social-manager-api/dtos/update-school-social.dto";
import { SchoolService } from "../../tenanted/school/school.service";
import { SchoolSocialService } from "../../tenanted/school-social/school-sochial.service";
import { SchoolSocial } from "../../tenanted/school-social/school-social.entity";
import { MessageDto } from "../../utils/dtos/message.dto";

@Injectable()
export class SchoolSocialManagerService {
  constructor(private schoolService: SchoolService, private schoolSocialService: SchoolSocialService) {}

  async createSocialLink(school_id: string, dto: CreateSchoolSocialDto): Promise<SchoolSocial> {
    const school = await this.schoolService.findOne({
      where: { id: school_id },
      relations: { socials: true },
    });
    if (!school) throw new NotFoundException(`school doesn't exist`);
    const social = await this.schoolSocialService.create(dto);
    await school.socials.push(social);
    this.schoolService.repository.save(school);
    return social;
  }

  async deleteSocialLink(school_id: string, social_id: string): Promise<MessageDto> {
    const school = await this.schoolService.findOne({
      where: { id: school_id },
      relations: { socials: true },
    });
    if (!school) throw new NotFoundException(`school doesn't exist`);
    school.socials = school.socials.filter((s) => s.id !== social_id);
    this.schoolService.repository.save(school);
    return new MessageDto("social removed");
  }

  async updateSocialLink(social_id: string, dto: UpdateSchoolSocialDto): Promise<MessageDto> {
    this.schoolSocialService.update(social_id, dto);
    return new MessageDto("social updated");
  }
}
