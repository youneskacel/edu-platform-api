import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateLessonContenValidationtDto {
  @ApiProperty({
    type: "string",
    description: "Title",
    example: "Check H1 Tag",
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({
    type: "string",
    description: "Regex",
    example: "<h1>[a-zA-Z]+</h1>",
  })
  @IsString()
  regex: string;
}
