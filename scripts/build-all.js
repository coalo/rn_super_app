#!/usr/bin/env node
/**
 * Build ALL bundles (base + every sub-system).
 *
 * Usage:
 *   node scripts/build-all.js [--platform ios|android]
 */
const { execSync } = require('child_process');
const path = require('path');

const platform = process.argv.includes('--platform')
    ? process.argv[process.argv.indexOf('--platform') + 1]
    : 'ios';

const projectRoot = path.resolve(__dirname, '..');

const subsystems = [
    { name: 'home', offset: 100000 },
    { name: 'shop', offset: 200000 },
    { name: 'profile', offset: 300000 },
];

console.log('='.repeat(60));
console.log('  Super App - Full Bundle Build');
console.log('='.repeat(60));

// 1. Build base bundle first
console.log('\n[1/2] Building base bundle...');
execSync(
    `node scripts/build-base-bundle.js --platform ${platform}`,
    { cwd: projectRoot, stdio: 'inherit' },
);

// 2. Build each sub-system
console.log('\n[2/2] Building sub-system bundles...');
subsystems.forEach(({ name, offset }) => {
    execSync(
        `node scripts/build-subsystem-bundle.js --name ${name} --offset ${offset} --platform ${platform}`,
        { cwd: projectRoot, stdio: 'inherit' },
    );
});

console.log('\n' + '='.repeat(60));
console.log('  All bundles built successfully!');
console.log('='.repeat(60));
console.log('\nOutput directory: bundles/');
console.log(`  base.${platform}.bundle`);
subsystems.forEach(({ name }) => {
    console.log(`  ${name}.${platform}.bundle`);
});
console.log('');
