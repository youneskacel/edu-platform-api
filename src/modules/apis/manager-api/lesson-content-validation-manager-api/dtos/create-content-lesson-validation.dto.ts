import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateLessonContentValidationDto {
  @ApiProperty({
    type: "string",
    description: "Title",
    example: "Check H1 Tag",
  })
  @IsString()
  name: string;

  @ApiProperty({
    type: "string",
    description: "Regex",
    example: "<h1>[a-zA-Z]+</h1>",
  })
  @IsString()
  regex: string;
}
