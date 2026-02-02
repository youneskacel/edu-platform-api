import { Module } from '@nestjs/common';

import { ConfigurationModule } from '../../modules/configurations/configuration.module';
import { GoogleAuthService } from './google-auth.service';

@Module({
  imports: [ConfigurationModule],
  controllers: [],
  providers: [GoogleAuthService],
  exports: [GoogleAuthService],
})
export class GoogleAuthModule {}
