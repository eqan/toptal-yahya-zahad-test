import { v4 as uuidv4 } from 'uuid';
import { ITokenRepository } from '../domain/token.types';
import { CreateTokenInput } from '../domain/token.validation';
import { TokenResponse } from '../domain/token.types';
import { Token } from '../domain/token.entity';

export class TokenService {
  constructor(private readonly tokenRepository: ITokenRepository) {}

  async createToken(input: CreateTokenInput): Promise<TokenResponse> {
    const tokenId = `token_${uuidv4().replace(/-/g, '').substring(0, 10)}`;
    const tokenString = uuidv4().replace(/-/g, '');
    
    const now = new Date();
    const expiresAt = new Date(now.getTime() + input.expiresInMinutes * 60 * 1000);

    const token = await this.tokenRepository.create({
      id: tokenId,
      userId: input.userId,
      scopes: input.scopes,
      token: tokenString,
      expiresAt,
    });

    return this.mapToResponse(token);
  }

  async getNonExpiredTokens(userId: string): Promise<TokenResponse[]> {
    const tokens = await this.tokenRepository.findNonExpiredByUserId(userId);
    return tokens.map(token => this.mapToResponse(token));
  }

  private mapToResponse(token: Token): TokenResponse {
    return {
      id: token.id,
      userId: token.userId,
      scopes: token.scopes,
      createdAt: token.createdAt.toISOString(),
      expiresAt: token.expiresAt.toISOString(),
      token: token.token,
    };
  }
}

