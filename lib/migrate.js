const db = require('./db').default;
const fs = require('fs');
const path = require('path');

const migrationsDir = path.join(process.cwd(), 'migrations');
const migrationFiles = fs.readdirSync(migrationsDir).filter(f => f.endsWith('.sql'));

for (const file of migrationFiles) {
  const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
  db.exec(sql);
}