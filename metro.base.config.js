/**
 * Metro config for building the BASE bundle.
 * Contains: React, React Native, shared code, host app.
 * Excludes: sub-system directories.
 * Persists module ID map so sub-system builds can reuse IDs.
 */
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { createModuleIdFactory } = require('./scripts/module-id-factory');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

const SUBSYSTEM_DIR = path.resolve(__dirname, 'src', 'subsystems');

const config = {
    serializer: {
        // offset=0, persist=true -> writes base-module-ids.json
        createModuleIdFactory: () => createModuleIdFactory(0, true),
        processModuleFilter: (module) => {
            // Exclude everything under src/subsystems/
            return !module.path.startsWith(SUBSYSTEM_DIR);
        },
    },
};

module.exports = mergeConfig(defaultConfig, config);
