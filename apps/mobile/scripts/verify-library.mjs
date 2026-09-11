import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const stories = readFileSync(join(root, 'src/data/stories.ts'), 'utf8');
const ageBands = readFileSync(join(root, 'src/data/ageBands.ts'), 'utf8');

const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};

if (!stories.includes("id: 'fox-and-grapes'")) fail('missing fox-and-grapes');
if (!stories.includes("theme: 'Contentment'")) fail('fox/grapes theme should be Contentment');
if (!stories.includes("id: 'bundle-of-sticks'")) fail('missing bundle-of-sticks');
if (!stories.includes("theme: 'Unity'")) fail('bundle-of-sticks theme should be Unity');
if (!stories.includes('export const storiesForAge')) fail('storiesForAge missing');
if (!ageBands.includes("label: '4–5'")) fail('age band 4–5 missing');
if (!ageBands.includes('export const ageBandLabel')) fail('ageBandLabel missing');

console.log('library checks passed');
