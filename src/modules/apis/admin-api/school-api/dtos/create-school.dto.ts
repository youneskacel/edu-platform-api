import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsOptional, IsString } from "class-validator";

import { Country } from "../../../../utils/enums/countries.enum";
import { SchoolType } from "../../../../tenanted/school/enums/school-type.enum";

export class CreateSchoolDto {
  @ApiProperty({
    type: "string",
    description: "Name",
    example: "John",
  })
  @IsString()
  name: string;

  @ApiProperty({
    type: "string",
    description: "City",
    example: "Kiev",
  })
  @IsString()
  @IsOptional()
  city: string;

  @ApiProperty({
    type: "string",
    description: "Count code",
    example: "ua",
  })
  @IsString()
  @IsOptional()
  country: Country;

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
