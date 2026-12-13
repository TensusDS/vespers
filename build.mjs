import { build } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const result = await build({
  configFile: false,
  build: { write: false, target: 'es2022', lib: { entry: 'src/main.ts', name: 'Vespers', formats: ['iife'] } },
});
const js = (Array.isArray(result) ? result[0] : result).output[0].code;
const license = readFileSync(join(dirname(fileURLToPath(import.meta.resolve('three'))), '..', 'LICENSE'), 'utf8');
const html = readFileSync('index.html', 'utf8').replace(
  '<script type="module" src="/src/main.ts"></script>',
  () => '<!--' + license + '--><script>' + js.replaceAll('</script', '<\\/script') + '</script>',
);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/Vespers.html', html);
