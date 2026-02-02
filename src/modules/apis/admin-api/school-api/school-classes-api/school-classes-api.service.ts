import { Injectable, NotFoundException } from "@nestjs/common";

import { OrganizationCustomizationService } from "../../../../core/organization-customization/organization-customization.service";
import { SchoolMangerService } from "../../../../managers/school-manager/school-manager.service";
import { Class } from "../../../../tenanted/class/class.entity";
import { ClassService } from "../../../../tenanted/class/class.service";
import { SchoolService } from "../../../../tenanted/school/school.service";
import { MessageDto } from "../../../../utils/dtos/message.dto";
import { UpdateClassDto } from "../../../manager-api/school-class-manager-api/dtos/update-class.dto";
import { CreateClassDto } from "../dtos/create-class.dto";

@Injectable()
export class SchoolClassesApiService {
  constructor(
    private schoolService: SchoolService,
    private organizationCustomizationService: OrganizationCustomizationService,
    private schoolManagerService: SchoolMangerService,
    private classService: ClassService
  ) {}
  async createClass(id: string, org_id: string, dto: CreateClassDto): Promise<Class> {
    const school = await this.schoolService.findOne({
      where: { id },
    });
    if (!school) throw new NotFoundException(`school doesn't exis`);
    const customization = await this.organizationCustomizationService.findOne({
      where: { organization: { id: org_id } },
    });
    return this.schoolManagerService.createClass(
      { ...dto, name: (customization.custom_group_name ?? "") + dto.name },
      school
    );
  }

  async getClasses(school_id: string): Promise<Class[]> {
    return this.classService.find({
      school: {
        id: school_id,
      },
    });
  }

  async updateClass(class_id: string, dto: UpdateClassDto): Promise<MessageDto> {
    await this.classService.update(class_id, dto);
    return new MessageDto("class updated");
  }

  async deleteClass(id: string): Promise<MessageDto> {
    await this.classService.remove(id);
    return new MessageDto("class removed");
  }
}
