import { ConfigService } from '@nestjs/config';

export function getJwtSecret(config: Pick<ConfigService, 'get'>): string {
  const secret = config.get<string>('JWT_SECRET');

  if (!secret?.trim()) {
    throw new Error('JWT_SECRET is not set. Define it in the .env file.');
  }

  return secret;
}
