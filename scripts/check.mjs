import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
if (config.outputDirectory !== 'dist' || config.framework !== null || config.buildCommand !== '') {
  throw new Error('Expected the static Vercel configuration with dist output and no build command.');
}
const output = path.join(root, config.outputDirectory);
for (const file of ['index.html', 'style.css', 'app.js']) {
  if (!fs.statSync(path.join(output, file)).isFile()) throw new Error(`Missing ${file}`);
}
execFileSync(process.execPath, ['--check', path.join(output, 'app.js')], { stdio: 'inherit' });
const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(output, 'app.js'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(match => match[1]);
const images = [...new Set([...app.matchAll(/image:'([^']+)'/g)].map(match => `assets/${match[1]}.png`))];
for (const ref of [...refs, ...images]) {
  if (/^(https?:|mailto:|data:)/.test(ref)) continue;
  const target = path.resolve(output, ref);
  if (!target.startsWith(output + path.sep) || !fs.existsSync(target)) throw new Error(`Missing or invalid local asset: ${ref}`);
  if (ref.endsWith('.png')) {
    const header = fs.readFileSync(target).subarray(0, 8).toString('hex');
    if (header !== '89504e470d0a1a0a') throw new Error(`Invalid PNG: ${ref}`);
  }
}
for (const file of ['index.html', 'style.css', 'app.js']) {
  const content = fs.readFileSync(path.join(output, file), 'utf8');
  if (/(?:file:\/\/|localhost:|127\.0\.0\.1:|library-file:)/.test(content)) throw new Error(`Local-only reference in ${file}`);
}
console.log(`Deployment checks passed: static entry files, JavaScript syntax, ${images.length} artwork references and Vercel configuration.`);
