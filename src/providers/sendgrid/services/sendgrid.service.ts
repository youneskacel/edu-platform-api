import { Inject, Injectable } from "@nestjs/common";
import { ConfigType } from "@nestjs/config";
import * as SendGrid from "@sendgrid/mail";

// Config
import sendgridConfig from "../config/sendgrid.config";

@Injectable()
export class SendgridService {
  constructor(
    @Inject(sendgridConfig.KEY)
    { sendgridApiKey }: ConfigType<typeof sendgridConfig>
  ) {
    SendGrid.setApiKey(sendgridApiKey);
  }

  async send(mail: SendGrid.MailDataRequired): Promise<[SendGrid.ClientResponse, Record<string, unknown>]> {
    return await SendGrid.send(mail);
  }
}
