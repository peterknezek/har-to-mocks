import { readFileSync, rmSync } from 'node:fs';

import * as esbuild from 'esbuild';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8'));

rmSync(new URL('./lib', import.meta.url), { recursive: true, force: true });

// A failed build rejects, which stops the script with a non-zero exit code
const { metafile } = await esbuild.build({
  absWorkingDir: import.meta.dirname,
  entryPoints: ['src/index.ts'],
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'esm',
  outfile: 'lib/index.js',
  // "dependencies" are installed with the package, so they are imported at runtime.
  // Everything else (devDependencies such as archy) is bundled.
  external: Object.keys(pkg.dependencies),
  keepNames: true,
  metafile: true,
  logLevel: 'info',
});

const sourceFiles = Object.keys(metafile.inputs).filter((file) => !file.includes('node_modules'));
console.log(`✓ Bundled ${sourceFiles.length} source files`);
