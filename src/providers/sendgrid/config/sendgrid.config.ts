import { registerAs } from "@nestjs/config";

import { ConfigurationService } from "../../../modules/configurations/configuration.service";

const configurationService = new ConfigurationService();

export default registerAs("sendgrid", () => ({
  sendgridApiKey: configurationService.get("SENDGRID_API_KEY"),
}));
