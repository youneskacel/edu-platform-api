import { FileTypeValidator, Injectable, MaxFileSizeValidator, ParseFilePipe } from "@nestjs/common";

@Injectable()
export class ParseImagePipe extends ParseFilePipe {
  constructor(maxSize: number) {
    super({
      validators: [
        new MaxFileSizeValidator({ maxSize }),
        new FileTypeValidator({
          fileType: new RegExp(/[./](gif|jpg|jpeg|tiff|png)$/i),
        }),
      ],
    });
  }
}
