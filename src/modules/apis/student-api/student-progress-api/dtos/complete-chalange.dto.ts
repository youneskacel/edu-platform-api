import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class ChompleteChalangeDTO {
  @ApiProperty({
    type: "string",
    description: "Lesson Content ID",
  })
  @IsString()
  readonly lesson_content_id?: string;
}
