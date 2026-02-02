import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsOptional, IsString } from "class-validator";

import { Country } from "../../../../utils/enums/countries.enum";
import { SchoolType } from "../../../../tenanted/school/enums/school-type.enum";

export class UpdateSchoolDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "CodeTribe",
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({
    type: "string",
    description: "County",
    example: "ua",
  })
  @IsString()
  @IsOptional()
  country: Country;

  @ApiProperty({
    type: "string",
    description: "Address",
    example: "",
  })
  @IsString()
  @IsOptional()
  address: string;

  @ApiProperty({
    type: "string",
    description: "City",
    example: "",
  })
  @IsString()
  @IsOptional()
  city: string;

  @ApiProperty({
    type: "string",
    description: "About",
    example: "",
  })
  @IsString()
  @IsOptional()
  about: string;

  @ApiProperty({
    type: "string",
    description: "Phone",
    example: "",
  })
  @IsString()
  @IsOptional()
  phone: string;

  @ApiProperty({
    type: "string",
    description: "School active",
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  active: boolean;

  @ApiProperty({
    type: "string",
    description: "zip",
    example: "",
  })
  @IsString()
  @IsOptional()
  zip: string;

  @ApiProperty({
    type: "enum",
    enum: SchoolType,
    description: "type",
    example: "",
  })
  @IsEnum(SchoolType)
  @IsOptional()
  type: SchoolType;
}
