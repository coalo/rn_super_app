import { AppRegistry } from 'react-native';
import { SubSystemConfig, BundleLoadStatus } from '../../shared/types';

type StatusListener = (name: string, status: BundleLoadStatus, error?: string) => void;

class BundleLoader {
    private loaded: Set<string> = new Set();
    private loading: Map<string, Promise<void>> = new Map();
    private listeners: StatusListener[] = [];

    /** Check whether a sub-system bundle has already been loaded */
    isLoaded(name: string): boolean {
        return this.loaded.has(name);
    }

    /** Subscribe to load-status changes */
    addListener(fn: StatusListener): () => void {
        this.listeners.push(fn);
        return () => {
            this.listeners = this.listeners.filter(l => l !== fn);
        };
    }

    private emit(name: string, status: BundleLoadStatus, error?: string) {
        this.listeners.forEach(fn => fn(name, status, error));
    }

    /**
     * Load a sub-system bundle.
     * 1. If already loaded, return immediately.
     * 2. If loading is in progress, return the same promise.
     * 3. Otherwise call the native BundleLoaderModule to execute the JS bundle.
     */
    async load(config: SubSystemConfig): Promise<void> {
        const { name, bundleUrl } = config;

        if (this.loaded.has(name)) {
            return;
        }

        if (this.loading.has(name)) {
            return this.loading.get(name);
        }

        this.emit(name, 'loading');

        const promise = this.doLoad(name, bundleUrl);
        this.loading.set(name, promise);

        try {
            await promise;
            this.loaded.add(name);
            this.loading.delete(name);
            this.emit(name, 'loaded');
        } catch (err: any) {
            this.loading.delete(name);
            this.emit(name, 'error', err?.message ?? 'Unknown error');
            throw err;
        }
    }

    private async doLoad(name: string, url: string): Promise<void> {
        // Always use fetch+eval so the script runs in the current JS context
        // with the correct Metro module registry (__d/__r) and timing.
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch bundle: ${response.status}`);
        }
        const source = await response.text();
        console.log(`[BundleLoader] eval-ing "${name}" (${source.length} bytes)`);
        try {
            // eslint-disable-next-line no-eval
            eval(source);
        } catch (e: any) {
            console.error(`[BundleLoader] eval error for "${name}":`, e?.message);
            throw new Error(`Bundle eval failed: ${e?.message}`);
        }
        console.log('[BundleLoader] after eval, AppRegistry keys:', AppRegistry.getAppKeys());
    }

    /** Unload tracking (the JS context cannot truly unload, but we reset state) */
    markUnloaded(name: string): void {
        this.loaded.delete(name);
    }
}

export const bundleLoader = new BundleLoader();
