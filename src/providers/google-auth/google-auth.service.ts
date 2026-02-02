import { BadRequestException, Injectable } from "@nestjs/common";
import { OAuth2Client, TokenInfo } from "google-auth-library";
import { google } from "googleapis";

import { ConfigurationService } from "../../modules/configurations/configuration.service";

interface IAuthProviderData {
  email: string;
}

@Injectable()
export class GoogleAuthService {
  private oauth2Client: OAuth2Client;

  constructor(private configService: ConfigurationService) {
    this.oauth2Client = new google.auth.OAuth2(
      this.configService.get("GOOGLE_AUTH_CLIENT_ID"),
      this.configService.get("GOOGLE_AUTH_CLIENT_SECRET"),
      this.configService.get("GOOGLE_AUTH_CALLBACK_URL")
    );
  }

  async authenticate(token: string): Promise<TokenInfo> {
    try {
      const tokenInfo = await this.oauth2Client.getTokenInfo(token);
      return tokenInfo;
    } catch {
      throw new BadRequestException("something went wrong");
    }
  }
}
