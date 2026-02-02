import { Transform } from "class-transformer";
import { IsString, MaxLength } from "class-validator";

export class CreateTenantDto {
  @IsString()
  @MaxLength(9, {
    message: "Title is too long.",
  })
  @Transform((tenant_name) => tenant_name.value.toLowerCase().split(" ").join("_"))
  name: string;
}
