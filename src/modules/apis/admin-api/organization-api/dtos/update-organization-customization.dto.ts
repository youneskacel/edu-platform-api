import { ApiProperty } from "@nestjs/swagger";
import { IsObject, IsOptional, IsString } from "class-validator";

export class UpdateOrgCustomDto {
  @ApiProperty({
    type: "string",
    description: "Description",
    example: "Description of your organization",
  })
  @IsString()
  @IsOptional()
  description: string;

  @ApiProperty({
    type: "string",
    description: "Welcome Message",
    example: "Welcome Message of your organization",
  })
  @IsString()
  @IsOptional()
  welcome_message: string;

  @ApiProperty({
    type: "string",
    description: "Custom group name",
    example: "Custom group name",
  })
  @IsString()
  @IsOptional()
  custom_group_name: string;

  @ApiProperty({
    type: "string",
    description: "here we can set anythink abou custom theme",
    example: { primaryColor: "red" },
  })
  @IsObject()
  theme: string;
}
