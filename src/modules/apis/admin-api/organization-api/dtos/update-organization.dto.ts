import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsOptional, IsString, IsUrl } from "class-validator";

export class UpdateOrganizationDto {
  @ApiProperty({
    type: "string",
    description: "Email",
    example: "john@gmail.com",
  })
  @IsEmail()
  @IsString()
  @IsOptional()
  email: string;

  @ApiProperty({
    type: "string",
    description: "Name",
    example: "John",
  })
  @IsString()
  @IsOptional()
  title: string;

  @ApiProperty({
    type: "string",
    description: "Address",
    example: "Kiev, Independent 7",
  })
  @IsString()
  @IsOptional()
  address: string;

  @ApiProperty({
    type: "string",
    description: "Url",
    example: "https://link.com",
  })
  @IsString()
  @IsOptional()
  @IsUrl()
  url: string;
}
