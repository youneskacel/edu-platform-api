import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateGoalDto {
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
  readonly description?: string;

  @ApiProperty({
    type: "string",
    description: "Color",
    example: "Home Page",
  })
  @IsString()
  readonly color?: string;
}
