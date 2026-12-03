const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const envPath = path.resolve(__dirname, '../../.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

const inputFile = process.argv[2];
if (!inputFile || !fs.existsSync(inputFile)) {
  console.error('Usage: npm run wp:import -- <path-to-wp-export.json>');
  process.exit(1);
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('Error: DATABASE_URL is not set in backend/.env');
  process.exit(1);
}

async function runImport() {
  const records = JSON.parse(fs.readFileSync(inputFile, 'utf8'));
  if (!Array.isArray(records)) {
    console.error('Expected a JSON array of WordPress listings.');
    process.exit(1);
  }

  const pool = new Pool({
    connectionString,
    ssl: connectionString.includes('localhost') ? false : { rejectUnauthorized: false },
  });

  const client = await pool.connect();
  let imported = 0;

  try {
    for (const item of records) {
      const id = `WP-${item.id || item.ID}`;
      const slug = (item.slug || item.post_name || id).toLowerCase();
      const name = item.name || item.post_title || 'Untitled Listing';
      // Preserve original GlobalBN / WordPress URL (e.g. /{slug}) rather than forcing /biz/
      const sourcePath = item.path || `/${slug}`;

      await client.query(
        `INSERT INTO entities (id, type, name, slug, status)
         VALUES ($1, 'business', $2, $3, 'approved')
         ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, updated_at = NOW()`,
        [id, name, slug],
      );

      await client.query(
        `INSERT INTO url_registry (path, owner, entity_id, migration_status)
         VALUES ($1, 'wordpress', $2, 'legacy')
         ON CONFLICT (path) DO NOTHING`,
        [sourcePath, id],
      );

      imported++;
    }
    console.log(`✓ Idempotent WordPress import complete: ${imported} records processed.`);
  } catch (err) {
    console.error('Import failed:', err.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

runImport();
