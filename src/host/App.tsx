import React, { useState, useCallback } from 'react';
import { StatusBar } from 'react-native';
import { SubSystemConfig } from '../shared/types';
import { LauncherScreen } from './screens/LauncherScreen';
import { SubSystemScreen } from './screens/SubSystemScreen';

type Route =
    | { type: 'launcher' }
    | { type: 'subsystem'; config: SubSystemConfig };

const HostApp: React.FC = () => {
    const [route, setRoute] = useState<Route>({ type: 'launcher' });

    const handleNavigate = useCallback((config: SubSystemConfig) => {
        setRoute({ type: 'subsystem', config });
    }, []);

    const handleGoBack = useCallback(() => {
        setRoute({ type: 'launcher' });
    }, []);

    return (
        <>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
            {route.type === 'launcher' ? (
                <LauncherScreen onNavigateToSubSystem={handleNavigate} />
            ) : (
                <SubSystemScreen config={route.config} onGoBack={handleGoBack} />
            )}
        </>
    );
};

export default HostApp;
