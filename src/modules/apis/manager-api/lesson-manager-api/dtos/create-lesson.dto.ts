import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsOptional, IsString } from "class-validator";

export class CreateLessonDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "John",
  })
  @IsString()
  name: string;

  @ApiProperty({
    type: "string",
    description: "Duration",
    example: "Duration time in minutes",
  })
  @IsString()
  @IsOptional()
  duration: string;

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
    description: "Description",
    example: "best module ever",
  })
  @IsString()
  description: string;
}
