import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsUrl } from "class-validator";

export class CreateOrganizationDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "John",
  })
  @IsString()
  name: string;

  @ApiProperty({
    type: "string",
    description: "url",
    example: "https://link.com",
  })
  @IsString()
  @IsOptional()
  @IsUrl()
  url: string;
}
