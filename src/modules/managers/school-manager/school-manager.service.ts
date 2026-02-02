import { Injectable, NotFoundException } from "@nestjs/common";
import { FindOptionsWhere } from "typeorm";
import ShortUniqueId from "short-unique-id";

import { AddTeacherDto } from "../../apis/admin-api/school-api/dtos/add-teacher.dto";
import { CreateClassDto } from "../../apis/admin-api/school-api/dtos/create-class.dto";
import { CreateSchoolDto } from "../../apis/admin-api/school-api/dtos/create-school.dto";
import { RemoveTeacherDto } from "../../apis/admin-api/school-api/dtos/remove-teacher.dto";
import { SearchSchoolPageOption } from "../../apis/manager-api/school-manager-api/dtos/search-school-page-option.dto";
import { UpdateSchoolDto } from "../../apis/manager-api/school-manager-api/dtos/update-school.dto";
import { UpdateSchoolContactDto } from "../../apis/manager-api/school-manager-api/dtos/update-school-contact.dto";
import { UpdateSchoolSettingDto } from "../../apis/manager-api/school-manager-api/dtos/update-school-setting.dto";
import { Class } from "../../tenanted/class/class.entity";
import { ClassService } from "../../tenanted/class/class.service";
import { School } from "../../tenanted/school/school.entity";
import { SchoolService } from "../../tenanted/school/school.service";
import { SchoolContact } from "../../tenanted/school-contact/school-contact.entity";
import { SchoolContactService } from "../../tenanted/school-contact/school-contact.service";
import { SchoolSetting } from "../../tenanted/school-setting/school-setting.entity";
import { SchoolSettingService } from "../../tenanted/school-setting/school-setting.service";
import { Role } from "../../tenanted/user/enums/role.enum";
import { User } from "../../tenanted/user/user.entity";
import { UserService } from "../../tenanted/user/user.service";
import { MessageDto } from "../../utils/dtos/message.dto";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { SchoolStatistic } from "../../utils/interfaces/school-statistic.dto";
import { ClassSettingService } from "../../tenanted/class-setting/class-setting.service";

const uid = new ShortUniqueId({ length: 10 });

@Injectable()
export class SchoolMangerService {
  constructor(
    private schoolService: SchoolService,
    private classService: ClassService,
    private userService: UserService,
    private classSettingService: ClassSettingService,
    private schoolContactService: SchoolContactService,
    private schoolSettingService: SchoolSettingService
  ) {}

  async create(dto: CreateSchoolDto): Promise<School> {
    const contact = await this.schoolContactService.create({});
    const setting = await this.schoolSettingService.create({});
    return this.schoolService.create({ ...dto, contact, setting });
  }

  async createClass(dto: CreateClassDto, school: School): Promise<Class> {
    const setting = await this.classSettingService.create({
      share_token: uid(),
    });
    return this.classService.create({ ...dto, school, setting });
  }

  async getSchools(pageOptionDto: PageOptionsDto, findOptions?: FindOptionsWhere<School>): Promise<PageDto<School>> {
    return this.schoolService.getSchools(pageOptionDto, findOptions);
  }

  async getTeachers(school_id: string, pageOptionDto: PageOptionsDto): Promise<PageDto<User>> {
    return this.userService.getBySchool(pageOptionDto, school_id);
  }

  async getSchool(school_id: string): Promise<School & SchoolStatistic> {
    const school = await this.schoolService.findOne({
      where: { id: school_id },
      relations: {
        socials: true,
        contact: true,
      },
    });
    if (!school) throw new NotFoundException(`school doesn't exist`);
    const teacher_count = await this.schoolService.getTeachersCount(school_id);
    const student_count = await this.schoolService.getStudentsCount(school_id);
    return {
      ...school,
      teacher_count,
      student_count,
    };
  }

  async getMySchools(dto: SearchSchoolPageOption, user_id: string): Promise<PageDto<School>> {
    const user = await this.userService.findOne({ where: { id: user_id } });
    if (user.role === Role.Owner || user.role === Role.Admin) return this.getSchools(dto);
    return this.schoolService.findByTeacher(dto, user_id);
  }

  async getContact(school_id: string): Promise<SchoolContact> {
    return this.schoolContactService.findOne({
      where: {
        school: { id: school_id },
      },
    });
  }

  async getSetting(school_id: string): Promise<SchoolSetting> {
    return this.schoolSettingService.findOne({
      where: {
        school: { id: school_id },
      },
    });
  }

  async updateSchool(school_id: string, dto: UpdateSchoolDto): Promise<MessageDto> {
    await this.schoolService.update(school_id, dto);
    return new MessageDto("school updated");
  }

  async udpateContact(school_id: string, dto: UpdateSchoolContactDto): Promise<MessageDto> {
    const school = await this.schoolService.findOne({
      where: { id: school_id },
      relations: { contact: true },
    });
    await this.schoolContactService.update(school.contact.id, dto);
    return new MessageDto("contacts udpated");
  }
  async updateSetting(school_id: string, dto: UpdateSchoolSettingDto): Promise<MessageDto> {
    const school = await this.schoolService.findOne({
      where: { id: school_id },
      relations: { setting: true },
    });
    await this.schoolSettingService.update(school.setting.id, dto);
    return new MessageDto("settings udpated");
  }

  async addTeacher(id: string, dto: AddTeacherDto): Promise<MessageDto> {
    const school = await this.schoolService.findOne({
      where: { id },
    });
    const user = await this.userService.findOne({
      where: { id: dto.user_id },
      relations: { schools: true },
    });
    if (!school) throw new NotFoundException("school doesn't exist");
    if (!user) throw new NotFoundException("use doesn't exist");
    user.schools.push(school);
    await this.userService.repository.save(user);
    return new MessageDto("teacher added");
  }

  async removeTeacher(school_id: string, dto: RemoveTeacherDto): Promise<MessageDto> {
    const user = await this.userService.findOne({
      where: { id: dto.user_id },
      relations: { schools: true },
    });
    if (!user) throw new NotFoundException("user doesn't exist");
    user.schools = user.schools.filter((s) => s.id !== school_id);
    await this.userService.repository.save(user);
    return new MessageDto("teacher removed");
  }
}
