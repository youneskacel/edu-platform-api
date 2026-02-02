import { IsOptional, IsString } from "class-validator";

import { PageOptionsDto } from "../../../../utils/dtos/page-option.dto";

export class LessonSearchOptions extends PageOptionsDto {
  @IsString()
  @IsOptional()
  readonly name?: string;

  @IsString()
  @IsOptional()
  readonly course_id?: string;

  @IsString()
  @IsOptional()
  readonly module_id?: string;

  @IsString()
  @IsOptional()
  readonly assignment_id?: string;
}
