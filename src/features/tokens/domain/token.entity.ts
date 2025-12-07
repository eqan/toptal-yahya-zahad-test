import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('tokens')
export class Token {
  @PrimaryColumn()
  id: string;

  @Column()
  userId: string;

  @Column('text', { array: true })
  scopes: string[];

  @Column()
  token: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column()
  expiresAt: Date;
}

