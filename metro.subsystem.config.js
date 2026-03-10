/**
 * Metro config for building a SUB-SYSTEM bundle.
 *
 * Env vars:
 *   SUBSYSTEM_OFFSET  - module ID offset (e.g. 100000)
 *
 * Excludes modules already shipped in the base bundle by path pattern:
 *   - node_modules/
 *   - src/host/
 *   - src/shared/
 *   - polyfill / setup files
 */
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { createModuleIdFactory } = require('./scripts/module-id-factory');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

const offset = parseInt(process.env.SUBSYSTEM_OFFSET || '100000', 10);
const projectRoot = __dirname;

// Directories already included in the base bundle
const BASE_DIRS = [
    path.join(projectRoot, 'node_modules'),
    path.join(projectRoot, 'src', 'host'),
    path.join(projectRoot, 'src', 'shared'),
];

const config = {
    serializer: {
        createModuleIdFactory: () => createModuleIdFactory(offset, false),
        processModuleFilter: (module) => {
            const p = module.path;
            // Exclude polyfills (they are in the base bundle)
            if (module.type === 'script') {
                return false;
            }
            for (const dir of BASE_DIRS) {
                if (p.startsWith(dir)) {
                    return false;
                }
            }
            return true;
        },
        // Do not re-run InitializeCore or other base startup modules
        getModulesRunBeforeMainModule: () => [],
    },
};

module.exports = mergeConfig(defaultConfig, config);
