const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const isWatch = process.argv.includes('--watch');
const rootDir = __dirname;
const outDir = path.join(rootDir, 'dist');

function inlineUiHtml(uiJs) {
  let html = fs.readFileSync(path.join(rootDir, 'src/ui.html'), 'utf8').trim();

  // The bundle is inlined below; drop the development-time references.
  html = html.replace(/<script\s+src="\.?\/?ui\.js"><\/script>\s*/i, '');
  html = html.replace(/<link\s+rel="stylesheet"\s+href="\.?\/?ui\.css"\s*\/?>\s*/i, '');
  html = html.replace('</body>', `<script>\n${uiJs}\n</script>\n</body>`);

  fs.writeFileSync(path.join(outDir, 'ui.html'), html);
}

let lastUiJs = '';

// Write ui.html after every successful UI build so watch mode stays in sync.
const inlineUiPlugin = {
  name: 'inline-ui-html',
  setup(build) {
    build.onEnd((result) => {
      if (result.errors.length > 0) return;
      const uiJs = result.outputFiles?.[0]?.text;
      if (!uiJs) return;
      lastUiJs = uiJs;
      inlineUiHtml(uiJs);
    });
  }
};

async function build() {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const shared = {
    bundle: true,
    target: 'es2022',
    minify: !isWatch,
    sourcemap: isWatch ? 'inline' : false,
    // Keep third-party license text in the published bundle.
    legalComments: 'eof',
    logLevel: 'info'
  };

  const mainCtx = await esbuild.context({
    ...shared,
    entryPoints: [path.join(rootDir, 'src/code.ts')],
    outfile: path.join(outDir, 'code.js')
  });

  const uiCtx = await esbuild.context({
    ...shared,
    entryPoints: [path.join(rootDir, 'src/ui.ts')],
    write: false,
    loader: { '.css': 'text' },
    plugins: [inlineUiPlugin]
  });

  if (isWatch) {
    await Promise.all([mainCtx.watch(), uiCtx.watch()]);

    // esbuild does not track ui.html, so re-inline it when it changes.
    fs.watch(path.join(rootDir, 'src/ui.html'), () => {
      if (!lastUiJs) return;
      inlineUiHtml(lastUiJs);
      console.log('Rebuilt ui.html');
    });

    console.log('Watching for changes...');
    return;
  }

  await Promise.all([mainCtx.rebuild(), uiCtx.rebuild()]);
  await Promise.all([mainCtx.dispose(), uiCtx.dispose()]);
  console.log('Build complete.');
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
