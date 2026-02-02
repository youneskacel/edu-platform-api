import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsOptional, IsString } from "class-validator";

export class UpdateCourseUnitDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "John",
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({
    type: "string",
    description: "Description",
    example: "best module ever",
  })
  @IsString()
  @IsOptional()
  description: string;

  @ApiProperty({
    type: "string",
    description: "Active",
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  active: boolean;
}
