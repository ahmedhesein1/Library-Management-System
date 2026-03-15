import 'dotenv/config';
import { existsSync, readdirSync } from 'fs';
import { DataSource } from 'typeorm';
import { join } from 'path';

const distDir = join(process.cwd(), 'dist');
const migrationsDir = join(distDir, 'database', 'migrations');

const migrationFiles = existsSync(migrationsDir)
  ? readdirSync(migrationsDir, { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.endsWith('.js'))
      .map((f) => join(migrationsDir, f.name))
      .sort()
  : [];

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USERNAME ?? 'postgres',
  password: process.env.DB_PASSWORD ?? 'postgres',
  database: process.env.DB_NAME ?? 'library_db',
  entities: [
    join(distDir, 'modules/books/infrastructure/persistence/book.orm-entity.js'),
    join(distDir, 'modules/borrowers/infrastructure/persistence/borrower.orm-entity.js'),
    join(distDir, 'modules/borrowing/infrastructure/persistence/borrowing-record.orm-entity.js'),
  ],
  migrations: migrationFiles,
  synchronize: false,
});
