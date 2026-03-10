import { SubSystemConfig, BundleManifest } from '../../shared/types';

/**
 * Central registry holding metadata for all available sub-systems.
 * In production this manifest can be fetched from a remote config server.
 */

const DEFAULT_BUNDLE_BASE = 'http://192.168.21.128:8082'; // dev server fallback
const PLATFORM = 'ios';

const manifest: BundleManifest = {
    version: '1.0.0',
    subsystems: [
        {
            name: 'home',
            displayName: 'Home',
            description: 'Dashboard & feeds',
            icon: '\u{1F3E0}',
            version: '1.0.0',
            bundleUrl: `${DEFAULT_BUNDLE_BASE}/home.${PLATFORM}.bundle`,
            bundleName: 'HomeSubSystem',
            moduleIdOffset: 100000,
        },
        {
            name: 'shop',
            displayName: 'Shop',
            description: 'Browse & purchase products',
            icon: '\u{1F6CD}',
            version: '1.0.0',
            bundleUrl: `${DEFAULT_BUNDLE_BASE}/shop.${PLATFORM}.bundle`,
            bundleName: 'ShopSubSystem',
            moduleIdOffset: 200000,
        },
        {
            name: 'profile',
            displayName: 'Profile',
            description: 'Account & settings',
            icon: '\u{1F464}',
            version: '1.0.0',
            bundleUrl: `${DEFAULT_BUNDLE_BASE}/profile.${PLATFORM}.bundle`,
            bundleName: 'ProfileSubSystem',
            moduleIdOffset: 300000,
        },
    ],
};

class BundleRegistry {
    private configs: Map<string, SubSystemConfig> = new Map();

    constructor() {
        manifest.subsystems.forEach(cfg => {
            this.configs.set(cfg.name, cfg);
        });
    }

    getAll(): SubSystemConfig[] {
        return Array.from(this.configs.values());
    }

    get(name: string): SubSystemConfig | undefined {
        return this.configs.get(name);
    }

    /** Allow runtime registration (e.g. from remote manifest update) */
    register(config: SubSystemConfig): void {
        this.configs.set(config.name, config);
    }

    unregister(name: string): void {
        this.configs.delete(name);
    }
}

export const bundleRegistry = new BundleRegistry();
