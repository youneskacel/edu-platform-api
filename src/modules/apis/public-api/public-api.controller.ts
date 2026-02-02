import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

import { MessageDto } from "../../utils/dtos/message.dto";

@ApiTags("Public API")
@Controller()
export class PublicApiController {
  @Get("/health")
  async getTenant(): Promise<MessageDto> {
    return new MessageDto("i'm supper helthy");
  }
}
