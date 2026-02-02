import { Injectable, NotFoundException } from "@nestjs/common";

import { AddMentorToClassDto } from "../../apis/manager-api/school-class-manager-api/dtos/add-mentor-to-class.dto";
import { RemoveMentorFromClassDto } from "../../apis/manager-api/school-class-manager-api/dtos/remove-mentor-from-class.dto";
import { ClassService } from "../../tenanted/class/class.service";
import { User } from "../../tenanted/user/user.entity";
import { UserService } from "../../tenanted/user/user.service";

@Injectable()
export class ClassMentorManagerService {
  constructor(private classService: ClassService, private userService: UserService) {}

  async getClassMentors(id: string): Promise<User[]> {
    const school_class = await this.classService.findOne({ where: { id }, relations: { mentors: true } });
    return school_class.mentors;
  }

  async addMentorToClass(id: string, dto: AddMentorToClassDto): Promise<void> {
    const unit = await this.classService.findOne({
      where: { id },
      relations: { mentors: true },
    });
    if (!unit) throw new NotFoundException("module doesn't exits");

    const lesson = await this.userService.findOne({
      where: { id: dto.user_id },
    });
    if (!lesson) throw new NotFoundException("lesson doesn't exits");

    unit.mentors.push(lesson);
    await this.classService.repository.save(unit);
  }

  async removeMentorFromClass(id: string, dto: RemoveMentorFromClassDto): Promise<void> {
    const unit = await this.classService.findOne({
      where: { id },
      relations: { mentors: true },
    });
    if (!unit) throw new NotFoundException("module doesn't exits");

    unit.mentors = unit.mentors.filter((m) => m.id !== dto.user_id);
    await this.classService.repository.save(unit);
  }
}
