#!/usr/bin/env node
/**
 * Build the BASE bundle.
 *
 * Usage:  node scripts/build-base-bundle.js [--platform ios|android]
 *
 * Outputs:
 *   bundles/base.<platform>.bundle
 *   bundles/base-module-ids.json  (written by Metro via module-id-factory)
 */
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const platform = process.argv.includes('--platform')
    ? process.argv[process.argv.indexOf('--platform') + 1]
    : 'ios';

const projectRoot = path.resolve(__dirname, '..');
const outputDir = path.join(projectRoot, 'bundles');
const outputBundle = path.join(outputDir, `base.${platform}.bundle`);
const outputAssets = path.join(outputDir, `base-assets-${platform}`);

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`\n📦 Building BASE bundle for ${platform}...\n`);

const cmd = [
    'npx react-native bundle',
    `--platform ${platform}`,
    '--dev false',
    '--entry-file index.js',
    `--bundle-output "${outputBundle}"`,
    `--assets-dest "${outputAssets}"`,
    '--config metro.base.config.js',
].join(' ');

try {
    execSync(cmd, { cwd: projectRoot, stdio: 'inherit' });
    console.log(`\n✅ Base bundle: ${outputBundle}`);

    // Verify the module-id map was persisted by Metro
    const mapFile = path.join(outputDir, 'base-module-ids.json');
    if (fs.existsSync(mapFile)) {
        const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
        console.log(`📝 Module ID map: ${Object.keys(map).length} modules persisted\n`);
    }
} catch (err) {
    console.error('❌ Base bundle build failed');
    process.exit(1);
}
