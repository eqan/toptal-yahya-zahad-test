export interface CreateTokenRequest {
  userId: string;
  scopes: string[];
  expiresInMinutes: number;
}

export interface TokenResponse {
  id: string;
  userId: string;
  scopes: string[];
  createdAt: string;
  expiresAt: string;
  token: string;
}

export interface ITokenRepository {
  create(data: {
    id: string;
    userId: string;
    scopes: string[];
    token: string;
    expiresAt: Date;
  }): Promise<Token>;
  
  findNonExpiredByUserId(userId: string): Promise<Token[]>;
}

import { Token } from './token.entity';

