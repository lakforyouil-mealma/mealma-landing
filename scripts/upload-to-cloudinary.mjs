// Uploads every file in /public/images to Cloudinary under the configured
// folder, using the local filename (without extension) as the public_id.
// Re-running is idempotent — overwrite is on, so updated assets replace the
// old ones at the same URL. Outputs a manifest at /public/cloudinary-manifest.json.
//
// Usage:
//   1. Fill in .env.local with NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
//      CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, CLOUDINARY_FOLDER
//   2. npm run upload:cloudinary

import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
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
  } catch {
    /* env file missing — rely on shell env */
  }
}

await loadEnvLocal();

const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const key = process.env.CLOUDINARY_API_KEY;
const secret = process.env.CLOUDINARY_API_SECRET;
const folder = process.env.CLOUDINARY_FOLDER || 'mealma';

if (!cloud || !key || !secret) {
  console.error(
    '\nMissing Cloudinary credentials. Edit .env.local and set:\n' +
      '  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME\n' +
      '  CLOUDINARY_API_KEY\n' +
      '  CLOUDINARY_API_SECRET\n'
  );
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloud,
  api_key: key,
  api_secret: secret,
  secure: true,
});

const imagesDir = join(root, 'public', 'images');
const files = (await readdir(imagesDir)).filter((f) =>
  /\.(png|jpg|jpeg|webp|avif|gif)$/i.test(f)
);

if (files.length === 0) {
  console.error(`No images found in ${imagesDir}`);
  process.exit(1);
}

console.log(`Uploading ${files.length} files to cloudinary "${cloud}" → folder "${folder}"\n`);

const manifest = {};
for (const file of files) {
  const localPath = join(imagesDir, file);
  const publicId = parse(file).name;
  process.stdout.write(`  ${file} … `);
  try {
    const res = await cloudinary.uploader.upload(localPath, {
      folder,
      public_id: publicId,
      overwrite: true,
      resource_type: 'image',
      use_filename: false,
      unique_filename: false,
    });
    manifest[publicId] = {
      public_id: res.public_id,
      secure_url: res.secure_url,
      width: res.width,
      height: res.height,
      bytes: res.bytes,
      format: res.format,
    };
    console.log(`ok  (${res.format}, ${(res.bytes / 1024).toFixed(0)} KB)`);
  } catch (err) {
    console.log(`FAIL — ${err.message}`);
    process.exitCode = 1;
  }
}

const manifestPath = join(root, 'public', 'cloudinary-manifest.json');
await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\nManifest written to ${manifestPath}`);
