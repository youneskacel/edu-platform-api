import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsEmail, IsOptional, IsString } from "class-validator";

import { Role } from "../../../tenanted/user/enums/role.enum";

export class SignupRequestDto {
  @ApiProperty({
    type: "string",
    description: "Email",
    example: "john@gmail.com",
  })
  @IsEmail({}, { message: "email is invalid" })
  @Transform((email) => email.value.toLowerCase())
  email: string;

  @ApiProperty({
    type: "string",
    description: "First name",
    example: "John",
  })
  @IsString()
  first_name: string;

  @ApiProperty({
    type: "string",
    description: "Last name",
    example: "Doe",
  })
  @IsString()
  last_name: string;

  @ApiProperty({
    type: "string",
    description: "Role",
    enum: [Role.Owner],
  })
  @IsString()
  @IsOptional()
  role: Role;

  @ApiProperty({
    type: "string",
    description: "Password",
    example: "******",
  })
  @IsString()
  password: string;
}
