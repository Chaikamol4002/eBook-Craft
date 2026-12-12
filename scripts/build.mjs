import { spawn } from 'node:child_process';
import { cpSync, mkdirSync, readdirSync, readFileSync, watch, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'src');
const output = join(root, 'dist');
const assetOutput = join(output, 'assets');
const config = join(root, 'tsconfig.json');
const appInfoPath = join(root, 'app-info.json');
const generatedAppInfoPath = join(source, 'appInfo.ts');
const packageJsonPath = join(root, 'package.json');

function syncAppInfo() {
  const info = JSON.parse(readFileSync(appInfoPath, 'utf8'));
  const name = String(info.name || 'eBook Craft');
  const shortName = String(info.shortName || name);
  const version = String(info.version || '0.0.0');
  const generator = String(info.generator || name);

  const generated = [
    '// Auto-generated from app-info.json by scripts/build.mjs — edit app-info.json instead.',
    'export const APP_INFO = {',
    `  NAME: ${JSON.stringify(name)},`,
    `  SHORT_NAME: ${JSON.stringify(shortName)},`,
    `  VERSION: ${JSON.stringify(version)},`,
    `  GENERATOR: ${JSON.stringify(generator)},`,
    '} as const;',
    '',
  ].join('\n');

  let current = '';
  try { current = readFileSync(generatedAppInfoPath, 'utf8'); } catch {}
  if (current !== generated) writeFileSync(generatedAppInfoPath, generated);

  const pkgText = readFileSync(packageJsonPath, 'utf8');
  const pkg = JSON.parse(pkgText);
  if (pkg.version !== version) {
    pkg.version = version;
    writeFileSync(packageJsonPath, `${JSON.stringify(pkg, null, 2)}\n`);
  }

  return { name, shortName, version, generator };
}

const deployedAppFiles = /^(?:index-|bookState-|dbService-|kepubService-|kfxService-|.*Modal-|ModalShell-)/;

function report(diagnostics) {
  if (!diagnostics.length) return;
  const host = {
    getCurrentDirectory: () => root,
    getCanonicalFileName: fileName => fileName,
    getNewLine: () => '\n',
  };
  throw new Error(ts.formatDiagnosticsWithColorAndContext(diagnostics, host));
}

function build() {
  const appInfo = syncAppInfo();
  const settings = ts.readConfigFile(config, ts.sys.readFile);
  if (settings.error) report([settings.error]);
  const project = ts.parseJsonConfigFileContent(settings.config, ts.sys, root, {}, config);
  report(project.errors);

  const program = ts.createProgram(project.fileNames, project.options);
  report(ts.getPreEmitDiagnostics(program));

  const files = new Map();
  const result = program.emit(undefined, (file, content) => {
    if (file.endsWith('.js')) {
      const runtime = relative(dirname(file), join(assetOutput, 'runtime', 'jsx-runtime.js'))
        .split(sep).join('/');
      const browserImport = runtime.startsWith('.') ? runtime : `./${runtime}`;
      content = content.replace(/^(import\s+[^\n]+?\s+from\s+)["']react\/jsx-runtime["'];/gm,
        (_, declaration) => `${declaration}${JSON.stringify(browserImport)};`);
    }
    files.set(file, content);
  });
  report(result.diagnostics);
  if (result.emitSkipped) throw new Error('TypeScript did not emit the application');

  mkdirSync(assetOutput, { recursive: true });
  for (const entry of readdirSync(join(root, 'assets'), { withFileTypes: true })) {
    if (entry.isFile() && !deployedAppFiles.test(entry.name) && !entry.name.startsWith('metadata-')) {
      cpSync(join(root, 'assets', entry.name), join(assetOutput, entry.name));
    }
  }
  cpSync(join(root, 'fonts'), join(output, 'fonts'), { recursive: true });
  cpSync(join(source, 'static'), assetOutput, { recursive: true });
  const manifestPath = join(assetOutput, 'manifest.webmanifest');
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    manifest.name = appInfo.name;
    manifest.short_name = appInfo.shortName;
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  } catch {}
  cpSync(join(source, 'app.css'), join(assetOutput, 'app.css'));
  for (const [file, content] of files) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  writeFileSync(join(output, 'index.html'), readFileSync(join(source, 'index.html')));
  console.log(`Built ${appInfo.name} v${appInfo.version} in dist/`);
}

build();

if (process.argv.includes('--watch')) {
  const port = process.env.EPUBCRAFT_DEV_PORT || '4174';
  const server = spawn(process.execPath, [join(root, 'serve.cjs'), port], { stdio: 'inherit' });
  let timer;
  const triggerRebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
      } catch (error) {
        console.error(error.message);
      }
    }, 120);
  };
  const watcher = watch(source, { recursive: true }, triggerRebuild);
  const infoWatcher = watch(appInfoPath, triggerRebuild);
  server.on('exit', code => {
    watcher.close();
    infoWatcher.close();
    clearTimeout(timer);
    process.exitCode = code ?? 0;
  });
  process.on('SIGINT', () => server.kill());
  process.on('SIGTERM', () => server.kill());
}

