import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateCourseUnitDto {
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
}
