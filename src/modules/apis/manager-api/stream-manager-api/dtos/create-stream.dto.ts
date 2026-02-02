import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateStreamDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "Monday Stream",
  })
  @IsString()
  name: string;

  @ApiProperty({
    type: "string",
    description: "Description",
    example: "HTML & CSS STREAM",
  })
  @IsString()
  description: string;
}
