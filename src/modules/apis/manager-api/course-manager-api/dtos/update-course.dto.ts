import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsOptional, IsString } from "class-validator";

import { CourseLevel } from "../../../../tenanted/course/enums/course-level.enum";

export class UpdateCoursetDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "JavaScript for befinner",
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({
    type: "string",
    enum: CourseLevel,
    description: "Course Level",
    example: CourseLevel.Beginner,
  })
  @IsEnum(CourseLevel)
  @IsOptional()
  level: CourseLevel;

  @ApiProperty({
    type: "string",
    description: "Price",
    example: "1200",
  })
  @IsString()
  @IsOptional()
  price: string;

  @ApiProperty({
    type: "string",
    description: "Preview",
    example: "",
  })
  @IsString()
  @IsOptional()
  preview: string;

  @ApiProperty({
    type: "string",
    description: "Description",
    example: "Best course ever",
  })
  @IsString()
  @IsOptional()
  description: string;

  @ApiProperty({
    type: "boolean",
    description: "active",
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  active: boolean;

  @ApiProperty({
    type: "boolean",
    description: "Draft",
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  draft: boolean;

  @ApiProperty({
    type: "boolean",
    description: "Public",
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  public: boolean;
}
