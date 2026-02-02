import { Injectable } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";

import { SendgridService } from "../../../providers/sendgrid/services/sendgrid.service";
import { ConfigurationService } from "../../configurations/configuration.service";
import { Stream } from "../../tenanted/stream/stream.entity";
import { ApplicationEventEnum } from "../users-manager/enums/application-event ";

@Injectable()
export class EmailsManagerService {
  constructor(private sendgridService: SendgridService, private configService: ConfigurationService) {}

  @OnEvent(ApplicationEventEnum.INVITE_USER)
  async sendInviteUser(email: string, invite_id: string, tenant_name: string): Promise<void> {
    const link = this.configService.get("FE_BASE_APP_URL");
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("INVITE_TEMPLATE_ID"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: {
            link,
            buttonLink: link + `/invite?id=${invite_id}&tenant_name=${tenant_name}`,
          },
        },
      ],
    };
    await this.sendgridService.send(message);
  }

  @OnEvent(ApplicationEventEnum.INVITE_STUDENT_CODE)
  async inviteStudentCode(email: string, code: number): Promise<void> {
    const link = this.configService.get("FE_BASE_APP_URL");
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("INVITE_STUDENT_CODE"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: {
            link: `${link}/auth/register?code=${code}`,
            code,
          },
        },
      ],
    };
    await this.sendgridService.send(message);
  }

  @OnEvent(ApplicationEventEnum.CREATE_ORG)
  async createOrganization(email: string): Promise<void> {
    // const link = this.configService.get("FE_BASE_APP_URL");
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("CREATE_ORG_TEMPLATE_ID"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: {},
        },
      ],
    };
    await this.sendgridService.send(message);
  }

  @OnEvent(ApplicationEventEnum.INVITE_STUDENT)
  async sendInviteStudent(email: string, temprorary_password: string, school_name: string): Promise<void> {
    const link = this.configService.get("FE_BASE_APP_URL");
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("INVITE_STUDENT_TEMPLATE_ID"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: {
            school_name,
            temprorary_password,
            link,
          },
        },
      ],
    };
    await this.sendgridService.send(message);
  }

  @OnEvent(ApplicationEventEnum.INVITE_TO_STREAM)
  async sendInviteToStream(email: string, stream: Stream): Promise<void> {
    const link =
      this.configService.get("FE_BASE_APP_URL") + `dashboard/stream/${stream.id}/?accessKey=${stream.accessKey}`;
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("INVITE_TO_STREAM_TEMPLATE_ID"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: {
            link,
          },
        },
      ],
    };
    await this.sendgridService.send(message);
  }

  @OnEvent(ApplicationEventEnum.RESET_STUDENT_PASSWORD)
  async sendResetPasswordStudent(email: string, reset_id: string, tenant_name: string): Promise<void> {
    const link = this.configService.get("FE_BASE_APP_URL");
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("RESET_PASSWORD_STUDENT_TEMPLATE_ID"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: {
            buttonLink: link + `/auth/submit-password?id=${reset_id}&tenant_name=${tenant_name}`,
          },
        },
      ],
    };
    await this.sendgridService.send(message);
  }

  @OnEvent(ApplicationEventEnum.DELETE_STUDENT)
  async sendDeleteStudent(email: string): Promise<void> {
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("DELETE_STUDENT_TEMPLATE_ID"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: {},
        },
      ],
    };
    await this.sendgridService.send(message);
  }

  @OnEvent(ApplicationEventEnum.ACCOUNT_REMOVED)
  async sendAccauntRemoved(email: string, tenant_name: string): Promise<void> {
    const message = {
      from: {
        email: this.configService.get("SENDGRID_EMAIL_FROM"),
        name: this.configService.get("SENDGRID_NAME_FROM"),
      },
      templateId: this.configService.get("REMOVE_MEMBER_TEMPLATE_ID"),
      personalizations: [
        {
          to: email,
          dynamicTemplateData: { tenant_name },
        },
      ],
    };
    await this.sendgridService.send(message);
  }
}
