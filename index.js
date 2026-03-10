/**
 * Super App - Entry Point
 *
 * Registers the Host App shell which manages sub-system bundle loading.
 */
import { AppRegistry } from 'react-native';
import HostApp from './src/host/App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => HostApp);
