import { ConfigService } from '@nestjs/config';

const DEFAULT_DEV_JWT_SECRET = 'dev-only-jwt-secret';

export function getJwtSecret(configService: ConfigService): string {
  const secret = configService.get<string>('JWT_SECRET');
  if (secret) {
    return secret;
  }

  const nodeEnv = configService.get<string>('NODE_ENV');
  if (nodeEnv === 'production') {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  return DEFAULT_DEV_JWT_SECRET;
}
