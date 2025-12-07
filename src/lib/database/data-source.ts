import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Token } from '@/src/features/tokens/domain/token.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'tokendb',
  synchronize: true, // Auto-sync schema in development
  logging: process.env.NODE_ENV === 'development',
  entities: [Token],
});

let isInitialized = false;

export async function getDataSource(): Promise<DataSource> {
  if (!isInitialized) {
    await AppDataSource.initialize();
    isInitialized = true;
  }
  return AppDataSource;
}

export { AppDataSource };

