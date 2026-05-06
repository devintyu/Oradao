// Run once to apply the academy + ai_usage migration to Supabase.
//
// Usage:
//   npx tsx scripts/run-migration.ts
//
// You need your Supabase DB password — find it at:
//   supabase.com → your project → Settings → Database → Connection string
//   It looks like: postgresql://postgres.acjkklnoohcacmqvrkex:[PASSWORD]@...
//
// Set it in .env.local as:
//   SUPABASE_DB_PASSWORD=your_password_here
//
// Then run this script once. Safe to run multiple times (IF NOT EXISTS).

import { Client } from 'pg';
import { readFileSync } from 'fs';
import { join } from 'path';

const PROJECT_REF = 'acjkklnoohcacmqvrkex';
const DB_PASSWORD = process.env.SUPABASE_DB_PASSWORD;

if (!DB_PASSWORD) {
  console.error('❌ SUPABASE_DB_PASSWORD not set in .env.local');
  console.error('   Find it in: Supabase dashboard → Settings → Database → Connection string');
  process.exit(1);
}

const connectionString = `postgresql://postgres.${PROJECT_REF}:${DB_PASSWORD}@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres`;

const sql = readFileSync(join(process.cwd(), 'supabase/migrations/20260430_academy_and_tracking.sql'), 'utf8');

async function main() {
  console.log('Connecting to Supabase...');
  const client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    console.log('✓ Connected');

    const statements = sql.split(';').map(s => s.trim()).filter(s => s.length > 0 && !s.startsWith('--'));

    for (const stmt of statements) {
      const preview = stmt.slice(0, 60).replace(/\n/g, ' ');
      process.stdout.write(`  ${preview}...`);
      await client.query(stmt);
      console.log(' ✓');
    }

    console.log('\n✅ Migration complete — 6 tables created (or already existed)');
    console.log('   ai_usage, academy_paths, academy_lessons, academy_progress, quiz_results, blog_posts');
  } catch (err) {
    console.error('\n❌ Migration error:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

main();
