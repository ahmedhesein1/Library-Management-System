const { execSync } = require('child_process');
const path = require('path');

const name = process.env.npm_config_name || process.argv[2];
if (!name) {
  console.error('Migration name is required. Use: npm run migration:generate --name=YourMigrationName');
  process.exit(1);
}

const migrationPath = path.join('src', 'database', 'migrations', name);
const dataSourcePath = path.join('dist', 'data-source.js');

console.log('Building...');
execSync('nest build', { stdio: 'inherit' });

console.log('Generating migration...');
execSync(
  `typeorm migration:generate "${migrationPath}" -d "${dataSourcePath}" -p`,
  { stdio: 'inherit' }
);
