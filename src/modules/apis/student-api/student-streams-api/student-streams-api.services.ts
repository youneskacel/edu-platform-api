import { Injectable } from "@nestjs/common";

import { Stream } from "../../../tenanted/stream/stream.entity";
import { StreamService } from "../../../tenanted/stream/stream.service";
import { PageDto } from "../../../utils/dtos/page.dto";
import { PageOptionsDto } from "../../../utils/dtos/page-option.dto";

@Injectable()
export class StudentStreamsApiService {
  constructor(private streamService: StreamService) {}

  async getMyStreams(id: string, dto: PageOptionsDto): Promise<PageDto<Stream>> {
    return this.streamService.getByStudent(id, dto);
  }
}
