import { z } from 'zod';

const envSchema = z.object({
  // Server Configuration
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z
    .coerce
    .number()
    .default(4200),
  VERSION: z.string().default('1'),
  // Database Configuration
  DATABASE_URL: z.string().url('DATABASE_URL deve ser uma URL válida'),
  // JWT Configuration
  JWT_SECRET: z.string().min(5, 'JWT_SECRET deve ter pelo menos 5 caracteres'),
  JWT_EXPIRES_IN: z.string().default('1d'),
  // Throttler Configuration
  THROTTLE_TTL: z.coerce.number().default(60), // Time window in seconds
  THROTTLE_LIMIT: z.coerce.number().default(100), // Max requests per time window
});

export type EnvSchema = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): EnvSchema {
    const parsed = envSchema.safeParse(config);

    if (!parsed.success) {
        console.error(parsed.error.format());
        throw new Error('❌ Invalid environment variables');
    }

    return parsed.data;
}

