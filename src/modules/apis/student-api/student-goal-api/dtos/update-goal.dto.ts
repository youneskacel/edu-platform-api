import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateGoalDto {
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
    description: "Color",
    example: "Home Page",
  })
  @IsString()
  @IsOptional()
  readonly color?: string;
}
