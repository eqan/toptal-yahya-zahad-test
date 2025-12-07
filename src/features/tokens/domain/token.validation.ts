import { z } from 'zod';

export const createTokenSchema = z.object({
  userId: z.string().min(1, 'userId must be a non-empty string'),
  scopes: z.array(z.string()).min(1, 'scopes must be a non-empty array'),
  expiresInMinutes: z.number().int().positive('expiresInMinutes must be a positive integer'),
});

export const getUserTokensSchema = z.object({
  userId: z.string().min(1, 'userId is required'),
});

export type CreateTokenInput = z.infer<typeof createTokenSchema>;
export type GetUserTokensInput = z.infer<typeof getUserTokensSchema>;

