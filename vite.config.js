import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Script } from 'node:vm';
import { calendarFile, lastDay, swans } from './src/reminders.js';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'aomori-offline',
    apply: 'build',
    async closeBundle() {
      const dist = new URL('./dist/', import.meta.url);
      await writeFile(new URL('reminders.ics', dist), calendarFile());
      await writeFile(new URL('reminders-0102.ics', dist), calendarFile(lastDay));
      await writeFile(new URL('reminders-swans.ics', dist), calendarFile(swans));
      const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
        .filter((entry) => entry.isFile() && entry.name !== 'sw.js' && !entry.name.endsWith('.ics'))
        .map((entry) => join(entry.parentPath, entry.name).slice(dist.pathname.length))
        .sort();
      const hash = createHash('sha256');
      const template = await readFile(new URL('./scripts/sw.js', import.meta.url), 'utf8');
      hash.update(template);
      for (const file of files) {
        hash.update(file);
        hash.update(await readFile(new URL(file, dist)));
      }
      const worker = template.replace('__VERSION__', hash.digest('hex').slice(0, 16))
        .replace('/*__FILES__*/[]', JSON.stringify(files));
      new Script(worker, { filename: 'sw.js' });
      await writeFile(new URL('sw.js', dist), worker);
    },
  }],
});
