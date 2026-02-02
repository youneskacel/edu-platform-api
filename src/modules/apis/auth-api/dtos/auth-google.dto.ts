import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class AuthGoogleRequestDto {
  @ApiProperty({
    type: "string",
    description: "CODE",
    example: "",
  })
  @IsString()
  auth_token: string;
}
