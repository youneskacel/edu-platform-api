import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsOptional, IsString } from "class-validator";

export class UpdateOrgContactDto {
  @ApiProperty({
    type: "string",
    description: "Email",
    example: "john@gmail.com",
  })
  @IsEmail()
  @IsOptional()
  email: string;

  @ApiProperty({
    type: "string",
    description: "Title",
    example: "Hot line",
  })
  @IsString()
  @IsOptional()
  title: string;

  @ApiProperty({
    type: "string",
    description: "Name",
    example: "John Doe",
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({
    type: "string",
    description: "Phone number",
    example: "+3808311938",
  })
  @IsString()
  @IsOptional()
  phone: string;
}
