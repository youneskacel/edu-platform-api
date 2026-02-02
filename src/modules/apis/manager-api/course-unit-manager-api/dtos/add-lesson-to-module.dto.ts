import { ApiProperty } from "@nestjs/swagger";
import { IsUUID } from "class-validator";

export class AddLessonToModuleDto {
  @ApiProperty({
    type: "string",
    description: "lesson id",
  })
  @IsUUID()
  lesson_id: string;
}
