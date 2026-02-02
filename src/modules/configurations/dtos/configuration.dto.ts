import { IsEmail, IsNotEmpty, IsNumberString, IsOptional, IsString } from "class-validator";

export class ConfigurationDto {
  @IsNotEmpty()
  @IsNumberString()
  APP_PORT: string;

  @IsNotEmpty()
  @IsString()
  FE_BASE_APP_URL: string;

  @IsNotEmpty()
  @IsString()
  NODE_ENV: string;
  /**
   * Database's section
   */
  @IsNotEmpty()
  @IsString()
  DB_PASSWORD: string;

  @IsNotEmpty()
  @IsString()
  DB_USERNAME: string;

  @IsNotEmpty()
  @IsString()
  DB_NAME: string;

  @IsNotEmpty()
  @IsString()
  DB_HOST: string;

  @IsNotEmpty()
  @IsString()
  DB_PORT: string;

  /**
   * Redis's section
   */
  @IsString()
  @IsOptional()
  REDIS_HOST: string;

  @IsString()
  @IsOptional()
  REDIS_PORT: string;

  @IsString()
  @IsOptional()
  REDIS_USER: string;

  @IsString()
  @IsOptional()
  REDIS_PASSWORD: string;

  /**
   * JWT's section
   */
  @IsString()
  @IsOptional()
  JWT_ACCESS_TOKEN_SECRET: string;

  @IsString()
  @IsOptional()
  INVITE_STUDENT_TTL: string;

  @IsNumberString()
  @IsOptional()
  JWT_ACCESS_TOKEN_TTL: string;

  @IsString()
  @IsOptional()
  JWT_REFRESH_TOKEN_SECRET: string;

  @IsNumberString()
  @IsOptional()
  JWT_REFRESH_TOKEN_TTL: string;

  /**
   *  Invite user
   */

  @IsNumberString()
  INVITE_USER_TTL: string;

  /**
   * Sendgrid section
   */
  @IsString()
  @IsOptional()
  SENDGRID_API_KEY: string;

  @IsEmail()
  @IsOptional()
  SENDGRID_EMAIL_FROM: string;

  @IsString()
  @IsOptional()
  SENDGRID_NAME_FROM: string;

  @IsString()
  @IsOptional()
  INVITE_TEMPLATE_ID: string;

  @IsString()
  @IsOptional()
  CREATE_ORG_TEMPLATE_ID;

  @IsString()
  @IsOptional()
  INVITE_STUDENT_CODE;

  @IsString()
  @IsOptional()
  INVITE_STUDENT_TEMPLATE_ID;

  @IsString()
  @IsOptional()
  INVITE_TO_STREAM_TEMPLATE_ID;

  @IsString()
  @IsOptional()
  RESET_PASSWORD_STUDENT_TEMPLATE_ID;

  @IsString()
  @IsOptional()
  DELETE_STUDENT_TEMPLATE_ID;

  @IsString()
  @IsOptional()
  RESET_PASSWORD_TTL;

  @IsString()
  @IsOptional()
  REMOVE_MEMBER_TEMPLATE_ID: string;

  /**
   * Stripe section
   */
  @IsString()
  @IsOptional()
  STRIPE_SECRET_KEY: string;

  @IsString()
  @IsOptional()
  STRIPE_WEBHOOK_SECRET: string;

  /**
   * Lokalise section
   */
  @IsString()
  @IsOptional()
  LOKALISE_PROJECT_ID: string;

  @IsString()
  @IsOptional()
  LOKALISE_SECRET: string;

  @IsString()
  @IsOptional()
  LOKALISE_API_KEY: string;

  @IsString()
  @IsOptional()
  LOKALISE_BASE_DOWNLOAD_URL: string;

  /**
   * AWS section
   */
  @IsString()
  @IsOptional()
  AWS_ACCESS_KEY_ID: string;

  @IsString()
  @IsOptional()
  AWS_SECRET_ACCESS_KEY: string;

  @IsString()
  @IsOptional()
  AWS_S3_BUCKET_NAME: string;

  /**
   * Google Auth section
   */
  @IsString()
  @IsOptional()
  GOOGLE_AUTH_CLIENT_ID: string;

  @IsString()
  @IsOptional()
  GOOGLE_AUTH_CLIENT_SECRET: string;

  @IsString()
  @IsOptional()
  GOOGLE_AUTH_CALLBACK_URL: string;
}
