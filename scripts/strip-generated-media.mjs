// Remove generated media from the static export before publishing.
// Podcasts and videos are hosted on YouTube; GitHub Pages should only carry HTML/CSS/JS/images.
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'out');

for (const folder of ['podcasts', 'videos']) {
  const target = path.join(outDir, folder);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
    console.log(`[deploy] removed out/${folder}`);
  }
}
