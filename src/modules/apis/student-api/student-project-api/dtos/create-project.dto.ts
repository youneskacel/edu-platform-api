import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsJSON, IsOptional, IsString } from "class-validator";

export class CreateProjectDto {
  @ApiProperty({
    type: "string",
    description: "Tile",
    example: "Home Page",
  })
  @IsString()
  readonly title?: string;

  @ApiProperty({
    type: "string",
    description: "Description",
    example: "any description",
  })
  @IsString()
  @IsOptional()
  readonly description?: string;

  @ApiProperty({
    type: "string",
    description: "Body",
    example: {},
  })
  @IsJSON()
  body: Record<string, unknown>;

  @ApiProperty({
    type: "boolean",
    description: "Make Project Publi OR Private",
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  readonly public?: boolean;

  @ApiProperty({
    type: "string",
    description: "Language",
    example: "html",
  })
  @IsString()
  readonly language?: string;
}
