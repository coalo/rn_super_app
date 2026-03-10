/**
 * Profile Sub-System entry point.
 */
import { AppRegistry } from 'react-native';
import ProfileApp from './ProfileApp';

(global as any).__subsystemComponents = (global as any).__subsystemComponents || {};
(global as any).__subsystemComponents['ProfileSubSystem'] = ProfileApp;
AppRegistry.registerComponent('ProfileSubSystem', () => ProfileApp);
