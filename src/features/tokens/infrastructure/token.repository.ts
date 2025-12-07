import { Repository, MoreThan } from 'typeorm';
import { Token } from '../domain/token.entity';
import { ITokenRepository } from '../domain/token.types';

export class TokenRepository implements ITokenRepository {
  constructor(private readonly repository: Repository<Token>) {}

  async create(data: {
    id: string;
    userId: string;
    scopes: string[];
    token: string;
    expiresAt: Date;
  }): Promise<Token> {
    const token = this.repository.create(data);
    return await this.repository.save(token);
  }

  async findNonExpiredByUserId(userId: string): Promise<Token[]> {
    return await this.repository.find({
      where: {
        userId,
        expiresAt: MoreThan(new Date()),
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }
}

