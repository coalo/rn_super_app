/**
 * Deterministic module ID factory with filesystem persistence.
 *
 * Base bundle: offset 0, writes ID map to bundles/base-module-ids.json
 * Sub-system bundles: offset N, reads base map to reuse shared module IDs
 */
const path = require('path');
const fs = require('fs');

const MAP_FILE = path.resolve(__dirname, '..', 'bundles', 'base-module-ids.json');

/**
 * @param {number} offset - Starting module ID (0 for base, 100000+ for sub-systems)
 * @param {boolean} persist - Write module->id map to disk (true for base build)
 */
function createModuleIdFactory(offset = 0, persist = false) {
    let nextId = offset;
    const idMap = new Map();

    // Sub-system builds load base IDs so shared modules keep the same ID
    let baseMap = new Map();
    if (offset > 0 && fs.existsSync(MAP_FILE)) {
        try {
            const data = JSON.parse(fs.readFileSync(MAP_FILE, 'utf8'));
            baseMap = new Map(Object.entries(data).map(([k, v]) => [k, Number(v)]));
        } catch (_) { }
    }

    return function getId(modulePath) {
        if (baseMap.has(modulePath)) {
            return baseMap.get(modulePath);
        }
        if (idMap.has(modulePath)) {
            return idMap.get(modulePath);
        }
        const id = nextId++;
        idMap.set(modulePath, id);

        // Persist map after every new entry (runs inside Metro's process)
        if (persist) {
            const outDir = path.dirname(MAP_FILE);
            if (!fs.existsSync(outDir)) {
                fs.mkdirSync(outDir, { recursive: true });
            }
            const obj = {};
            for (const [k, v] of idMap) {
                obj[k] = v;
            }
            fs.writeFileSync(MAP_FILE, JSON.stringify(obj));
        }

        return id;
    };
}

module.exports = { createModuleIdFactory };
