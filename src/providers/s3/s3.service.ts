import { Injectable } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";

import S3 = require("aws-sdk/clients/s3");

import { ConfigurationService } from "../../modules/configurations/configuration.service";
import { ApplicationEventEnum } from "../../modules/managers/users-manager/enums/application-event ";

@Injectable()
export class S3Service {
  private readonly s3: S3;

  constructor(private configService: ConfigurationService) {
    this.s3 = new S3({
      accessKeyId: this.configService.get("AWS_ACCESS_KEY_ID"),
      secretAccessKey: this.configService.get("AWS_SECRET_ACCESS_KEY"),
    });
  }

  getPath(tenant_id: string, file_name: string): string {
    return `tenant_${tenant_id}/${file_name}`;
  }

  @OnEvent(ApplicationEventEnum.REMOVE_FILE)
  async removeFile(filePath: string): Promise<void> {
    if (!filePath) return;
    await this.s3
      .deleteObject({
        Bucket: this.configService.get("AWS_S3_BUCKET_NAME"),
        Key: filePath,
      })
      .promise();
  }

  async uploadFile(filePath: string, dataRaw: Buffer): Promise<string> {
    const data = await this.s3
      .upload({
        Bucket: this.configService.get("AWS_S3_BUCKET_NAME"),
        ACL: "public-read",
        Key: filePath,
        Body: dataRaw,
      })
      .promise();

    return data.Location;
  }

  async readTranslationFile(fileName: string): Promise<string> {
    const parameters = {
      Bucket: this.configService.get("AWS_S3_BUCKET_NAME"),
      Key: fileName,
    };
    const response = await this.s3.getObject(parameters).promise();
    return response.Body.toString("utf-8");
  }
}
