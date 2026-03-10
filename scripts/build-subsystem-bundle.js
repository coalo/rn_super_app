#!/usr/bin/env node
/**
 * Build a single SUB-SYSTEM bundle.
 *
 * Usage:
 *   node scripts/build-subsystem-bundle.js --name home --offset 100000 [--platform ios]
 *
 * Outputs:
 *   bundles/<name>.<platform>.bundle
 */
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Parse args
function getArg(flag) {
    const idx = process.argv.indexOf(flag);
    return idx !== -1 ? process.argv[idx + 1] : undefined;
}

const name = getArg('--name');
const offset = getArg('--offset') || '100000';
const platform = getArg('--platform') || 'ios';

if (!name) {
    console.error('Usage: build-subsystem-bundle.js --name <name> [--offset N] [--platform ios|android]');
    process.exit(1);
}

const projectRoot = path.resolve(__dirname, '..');
const entryFile = path.join('src', 'subsystems', name, 'index.ts');
const outputDir = path.join(projectRoot, 'bundles');
const outputBundle = path.join(outputDir, `${name}.${platform}.bundle`);
const outputAssets = path.join(outputDir, `${name}-assets-${platform}`);

if (!fs.existsSync(path.join(projectRoot, entryFile))) {
    console.error(`❌ Entry file not found: ${entryFile}`);
    process.exit(1);
}

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`\n📦 Building sub-system "${name}" (offset=${offset}, platform=${platform})...\n`);

const cmd = [
    'npx react-native bundle',
    `--platform ${platform}`,
    '--dev false',
    `--entry-file "${entryFile}"`,
    `--bundle-output "${outputBundle}"`,
    `--assets-dest "${outputAssets}"`,
    `--config metro.subsystem.config.js`,
].join(' ');

const env = {
    ...process.env,
    SUBSYSTEM_NAME: name,
    SUBSYSTEM_OFFSET: offset,
};

try {
    execSync(cmd, { cwd: projectRoot, stdio: 'inherit', env });

    // Post-process: remove any __r(X) calls where X is NOT in the sub-system
    // ID range (i.e., < offset). These are base-bundle startup requires
    // (e.g. InitializeCore) that are already executed and not in the
    // Metro dev module registry, causing "Requiring unknown module" errors.
    const bundleContent = fs.readFileSync(outputBundle, 'utf8');
    const cleaned = bundleContent.replace(
        /^__r\((\d+)\);$/gm,
        (match, id) => (Number(id) >= offset ? match : ''),
    );
    fs.writeFileSync(outputBundle, cleaned, 'utf8');

    console.log(`\n✅ Sub-system bundle: ${outputBundle}`);
} catch (err) {
    console.error(`❌ Build failed for sub-system "${name}"`);
    process.exit(1);
}
