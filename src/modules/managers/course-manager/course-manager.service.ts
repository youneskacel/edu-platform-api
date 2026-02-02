import { Injectable, NotFoundException } from "@nestjs/common";
import { FindOptionsRelations } from "typeorm";

import { CreateCourseDto } from "../../apis/manager-api/course-manager-api/dtos/create-course.dto";
import { UpdateCoursetDto } from "../../apis/manager-api/course-manager-api/dtos/update-course.dto";
import { ClassSearchOptions } from "../../apis/manager-api/school-class-manager-api/dtos/class-search-option.dto";
import { Course } from "../../tenanted/course/course.entity";
import { CourseService } from "../../tenanted/course/course.service";
import { PageDto } from "../../utils/dtos/page.dto";

@Injectable()
export class CourseManagerService {
  constructor(private courseService: CourseService) {}

  async getList(dto: ClassSearchOptions): Promise<PageDto<Course>> {
    return this.courseService.getList(dto);
  }

  async getCourse(id: string, relations?: FindOptionsRelations<Course>): Promise<Course> {
    const course = await this.courseService.findOne({
      where: {
        id,
        active: true,
        units: {
          active: true,
          lessons: {
            active: true,
          },
        },
      },
      relations,
    });
    if (!course) throw new NotFoundException("course doesn't exits");
    return course;
  }

  async create(dto: CreateCourseDto): Promise<Course> {
    const course = await this.courseService.create({
      ...dto,
    });

    return course;
  }

  async updateCover(id: string, dto: { cover: string }): Promise<void> {
    await this.courseService.update(id, dto);
  }

  async update(id: string, dto: UpdateCoursetDto): Promise<void> {
    const course = await this.courseService.findOne({ where: { id } });
    if (!course) throw new NotFoundException("course doesn't exist");
    this.courseService.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    await this.courseService.remove(id);
  }
}
