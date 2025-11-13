import type { BuildOptions } from 'esbuild';

import esbuild from 'esbuild';
import path from 'path';
import fsp from 'fs/promises';

const watch = process.argv.slice(2).includes('-w');
const outdir = path.resolve(process.cwd(), watch ? 'build' : 'docs');

const config: BuildOptions = {
  entryPoints: [
    'src/index.ts',
    'src/index.html',
    'src/service.ts'
  ],
  loader: {
    ".html": "copy"
  },
  outdir,
  bundle: true,
  minify: !watch,
  metafile: watch,
  sourcemap: watch
};

await fsp.rm(outdir, { recursive: true, force: true });

if (watch) {
  const context = await esbuild.context(config);
  context.watch();
} else {
  const result = await esbuild.build(config);
  if (result.metafile) await fsp.writeFile(
    path.join(outdir, 'build.meta.json'),
    JSON.stringify(result.metafile)
  );
}
