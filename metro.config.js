const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { createModuleIdFactory } = require('./scripts/module-id-factory');
const path = require('path');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const SUBSYSTEM_DIR = path.resolve(__dirname, 'src', 'subsystems');

const config = {
    serializer: {
        // Use the same deterministic module IDs as the base bundle build,
        // so sub-system bundles built against base-module-ids.json are compatible
        // with the running Metro dev server.
        createModuleIdFactory: () => createModuleIdFactory(0, true),
        processModuleFilter: module => {
            // Exclude subsystem code from the base (same as metro.base.config.js)
            return !module.path.startsWith(SUBSYSTEM_DIR);
        },
    },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
