import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsJSON, IsOptional, IsString } from "class-validator";

export class UpdateProjectDto {
  @ApiProperty({
    type: "string",
    description: "Tile",
    example: "Home Page",
  })
  @IsString()
  @IsOptional()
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
  @IsOptional()
  body: Record<string, unknown>;

  @ApiProperty({
    type: "string",
    description: "Language",
    example: "html",
  })
  @IsString()
  readonly language?: string;

  @ApiProperty({
    type: "boolean",
    description: "Public",
    example: false,
  })
  @IsBoolean()
  @IsOptional()
  readonly public?: boolean;
}
