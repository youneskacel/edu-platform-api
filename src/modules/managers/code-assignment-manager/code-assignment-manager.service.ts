import { Injectable, NotFoundException } from "@nestjs/common";

import { CodeAssignmentSearchOptions } from "../../apis/manager-api/code-assignment-manager-api/dtos/code-assignment-search-option.dto";
import { CreateCodeAssignmentDto } from "../../apis/manager-api/code-assignment-manager-api/dtos/create-code-assignment.dto";
import { UpdateCodeAssignmentDto } from "../../apis/manager-api/code-assignment-manager-api/dtos/update-code-assignment.dto";
import { CodeAssignment } from "../../tenanted/code-assignment/code-assignment.entity";
import { CodeAssignmentService } from "../../tenanted/code-assignment/code-assignment.service";
import { PageDto } from "../../utils/dtos/page.dto";

@Injectable()
export class CodeAssignmentManagerService {
  constructor(private codeAssignmentService: CodeAssignmentService) {}

  async getList(dto: CodeAssignmentSearchOptions): Promise<PageDto<CodeAssignment>> {
    return this.codeAssignmentService.getList(dto);
  }

  async getCodeAssignment(id: string): Promise<CodeAssignment> {
    const unit = await this.codeAssignmentService.findOne({ where: { id } });
    if (!unit) throw new NotFoundException("module doesn't exits");
    return unit;
  }

  async create(dto: CreateCodeAssignmentDto): Promise<CodeAssignment> {
    return this.codeAssignmentService.create(dto);
  }

  async update(id: string, dto: UpdateCodeAssignmentDto): Promise<void> {
    const unit = await this.codeAssignmentService.findOne({ where: { id } });
    if (!unit) throw new NotFoundException("module doesn't exist");
    this.codeAssignmentService.update(id, dto);
  }

  async remove(id: string): Promise<void> {
    this.codeAssignmentService.remove(id);
  }
}
