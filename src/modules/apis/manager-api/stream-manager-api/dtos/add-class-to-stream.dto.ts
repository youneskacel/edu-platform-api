import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class AddClassToStream {
  @ApiProperty({
    type: "string",
    description: "Class ID",
    example: "",
  })
  @IsString()
  class_id: string;
}
