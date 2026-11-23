// Encrypts protected case studies after `astro build`.
//
// Every built page containing <!--LOCK-START--> … <!--LOCK-END--> has that part
// replaced with AES-256-GCM ciphertext (key derived from the password with
// PBKDF2-SHA256), and its password screen is switched on. Without the
// password, the case study text is unreadable, including in page source.
//
// The password comes from the PORTFOLIO_PASSWORD environment variable, or the
// file .portfolio-password in the project folder (kept out of git). If a
// protected page exists and no password is set, the build fails, so an
// unencrypted case study can never be published by accident.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { webcrypto as crypto } from 'node:crypto';
import path from 'node:path';

const DIST = path.resolve('dist');
const START = '<!--LOCK-START-->';
const END = '<!--LOCK-END-->';
const ITERATIONS = 310000;

async function getPassword() {
  if (process.env.PORTFOLIO_PASSWORD) return process.env.PORTFOLIO_PASSWORD.trim();
  try {
    return (await readFile('.portfolio-password', 'utf8')).trim();
  } catch {
    return '';
  }
}

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

const b64 = (bytes) => Buffer.from(bytes).toString('base64');

async function encrypt(plaintext, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const baseKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    baseKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plaintext));
  return { salt: b64(salt), iv: b64(iv), iterations: ITERATIONS, data: b64(data) };
}

const password = await getPassword();
let count = 0;

for await (const file of htmlFiles(DIST)) {
  let html = await readFile(file, 'utf8');
  const start = html.indexOf(START);
  if (start === -1) continue;
  const end = html.indexOf(END, start);
  if (end === -1) throw new Error(`Missing ${END} in ${file}`);

  if (!password) {
    console.error(`\n✖ ${path.relative(DIST, file)} is protected, but no password is set.`);
    console.error('  Add one to .portfolio-password (or set PORTFOLIO_PASSWORD) and build again.\n');
    process.exit(1);
  }

  const secret = html.slice(start + START.length, end);
  const payload = await encrypt(secret, password);
  html =
    html.slice(0, start) +
    '<div id="locked-content"></div>' +
    `<script type="application/json" id="locked-payload">${JSON.stringify(payload)}</script>` +
    html.slice(end + END.length);

  // Switch the password screen on
  html = html.replace(/(<section[^>]*\bdata-gate\b[^>]*?)\s+hidden(="")?/, '$1');

  await writeFile(file, html);
  count++;
  console.log(`🔒 encrypted ${path.relative(DIST, file)}`);
}

console.log(count ? `✓ ${count} protected page(s) encrypted` : '✓ no protected pages');
