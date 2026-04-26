// Uploads the catalog folder (~/Downloads/קטלוג) to Cloudinary under
// mealma/catalog/<family>/<code>. Strips the 'MA' / 'MaRB' filename prefix
// so the public_id is the bare code (101, 301, 501, ...). Specials in
// the base-top family map to friendly slugs.
//
// Idempotent: re-running overwrites the same public_ids.
//
// Usage:
//   npm run upload:catalog

import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { homedir } from 'node:os';
import { v2 as cloudinary } from 'cloudinary';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

async function loadEnvLocal() {
  try {
    const raw = await readFile(join(root, '.env.local'), 'utf8');
    for (const line of raw.split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  } catch {}
}
await loadEnvLocal();

const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const key = process.env.CLOUDINARY_API_KEY;
const secret = process.env.CLOUDINARY_API_SECRET;
const baseFolder = process.env.CLOUDINARY_FOLDER || 'mealma';

if (!cloud || !key || !secret) {
  console.error('Missing Cloudinary credentials in .env.local');
  process.exit(1);
}

cloudinary.config({ cloud_name: cloud, api_key: key, api_secret: secret, secure: true });

// Maps each Hebrew source folder → cloudinary subfolder family slug.
const FAMILIES = {
  'תמונה שניה לק גל': 'gel-color',
  'תמונה שניה ראבר בייס בצעים': 'color-rubber-base',
  'תמונה שנייה בייס וטופ': 'base-top',
  'תמונה שנייה פוליגל': 'polygel',
};

// Map non-numeric SKU stems to friendly slugs.
const SPECIAL = {
  MaNWTC: 'no-wipe-top-coat',
  MaRBC: 'rubber-base-coat',
};

function publicIdFor(filename) {
  const stem = parse(filename).name; // 'MA101', 'MaRB501', 'MaNWTC', 'MaRBC'
  if (SPECIAL[stem]) return SPECIAL[stem];
  // Numeric stems: strip leading Ma/MA, optionally RB.
  const m = stem.match(/^M[aA](?:RB)?(\d+)$/);
  if (m) return m[1];
  return stem;
}

const sourceRoot = join(homedir(), 'Downloads', 'קטלוג');
console.log(`\nUploading catalog from ${sourceRoot}`);
console.log(`→ Cloudinary "${cloud}", base folder "${baseFolder}/catalog"\n`);

const manifest = {};
let total = 0;

for (const [hebrewFolder, familySlug] of Object.entries(FAMILIES)) {
  const dir = join(sourceRoot, hebrewFolder);
  let files;
  try {
    files = (await readdir(dir)).filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f));
  } catch (err) {
    console.log(`  [skip] ${hebrewFolder} — ${err.message}`);
    continue;
  }
  console.log(`\n[${familySlug}] ${files.length} files`);
  manifest[familySlug] = {};

  for (const file of files) {
    const localPath = join(dir, file);
    const code = publicIdFor(file);
    const cloudFolder = `${baseFolder}/catalog/${familySlug}`;
    process.stdout.write(`  ${file} → ${cloudFolder}/${code} … `);
    try {
      const res = await cloudinary.uploader.upload(localPath, {
        folder: cloudFolder,
        public_id: code,
        overwrite: true,
        resource_type: 'image',
        use_filename: false,
        unique_filename: false,
      });
      manifest[familySlug][code] = {
        public_id: res.public_id,
        secure_url: res.secure_url,
        width: res.width,
        height: res.height,
        bytes: res.bytes,
        format: res.format,
      };
      total += 1;
      console.log(`ok (${res.format}, ${(res.bytes / 1024).toFixed(0)} KB)`);
    } catch (err) {
      console.log(`FAIL — ${err.message}`);
      process.exitCode = 1;
    }
  }
}

const manifestPath = join(root, 'public', 'catalog-manifest.json');
await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\nUploaded ${total} files. Manifest: ${manifestPath}`);
