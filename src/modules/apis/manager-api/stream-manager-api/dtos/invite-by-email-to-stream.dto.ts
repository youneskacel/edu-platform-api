import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class InviteByEmailToStream {
  @ApiProperty({
    type: "string",
    description: "Student ID",
    example: "",
  })
  @IsString()
  @IsEmail()
  email: string;
}
