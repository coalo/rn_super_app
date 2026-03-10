export interface SubSystemConfig {
    name: string;
    displayName: string;
    description: string;
    icon: string;
    version: string;
    bundleUrl: string;       // Remote URL or local file path
    bundleName: string;      // Registered component name in AppRegistry
    moduleIdOffset: number;  // Unique ID range offset for this sub-system
}

export interface BundleManifest {
    version: string;
    subsystems: SubSystemConfig[];
}

export type BundleLoadStatus = 'idle' | 'loading' | 'loaded' | 'error';

export interface SubSystemState {
    config: SubSystemConfig;
    status: BundleLoadStatus;
    error?: string;
}
