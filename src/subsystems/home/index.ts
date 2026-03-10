/**
 * Home Sub-System entry point.
 * Registers the root component so the host app can render it on demand.
 */
import { AppRegistry } from 'react-native';
import HomeApp from './HomeApp';

(global as any).__subsystemComponents = (global as any).__subsystemComponents || {};
(global as any).__subsystemComponents['HomeSubSystem'] = HomeApp;
AppRegistry.registerComponent('HomeSubSystem', () => HomeApp);
