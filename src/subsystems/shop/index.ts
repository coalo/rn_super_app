/**
 * Shop Sub-System entry point.
 */
import { AppRegistry } from 'react-native';
import ShopApp from './ShopApp';

(global as any).__subsystemComponents = (global as any).__subsystemComponents || {};
(global as any).__subsystemComponents['ShopSubSystem'] = ShopApp;
AppRegistry.registerComponent('ShopSubSystem', () => ShopApp);
