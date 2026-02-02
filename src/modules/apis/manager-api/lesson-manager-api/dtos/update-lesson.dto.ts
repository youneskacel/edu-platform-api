import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsBoolean, IsOptional, IsString } from "class-validator";

export class UpdateLessonDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "John",
  })
  @IsString()
  name: string;

  @ApiProperty({
    type: "string",
    description: "Description",
    example: "best module ever",
  })
  @IsString()
  description: string;

  @ApiProperty({
    type: "array",
    description: "Tips",
    example: ["foo", "boo"],
  })
  @IsArray()
  @IsOptional()
  tips: string[];

  @ApiProperty({
    type: "string",
    description: "Active",
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  active: boolean;

  @ApiProperty({
    type: "string",
    description: "Duration",
    example: "Duration time in minutes",
  })
  @IsString()
  @IsOptional()
  duration: string;

  @ApiProperty({
    type: "string",
    description: "Draft",
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  draft: boolean;
}
