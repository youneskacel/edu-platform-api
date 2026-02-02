import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class AddStudentToStream {
  @ApiProperty({
    type: "string",
    description: "Student ID",
    example: "",
  })
  @IsString()
  student_id: string;
}
