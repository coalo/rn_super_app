import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { SubSystemConfig } from '../../shared/types';
import { LoadingOverlay } from '../components/LoadingOverlay';
import { Colors } from '../../shared/theme';

interface Props {
    config: SubSystemConfig;
    onGoBack: () => void;
}

/**
 * Container that renders a loaded sub-system.
 * After the bundle is loaded, the sub-system registers its root component
 * in AppRegistry under `config.bundleName`. We retrieve and render it here.
 */
export const SubSystemScreen: React.FC<Props> = ({ config, onGoBack }) => {
    const [SubApp, setSubApp] = useState<React.ComponentType<any> | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            // Sub-systems register themselves in the global __subsystemComponents map
            // (set in their index.ts) so we can retrieve the component class directly.
            const components = (global as any).__subsystemComponents as
                | Record<string, React.ComponentType<any>>
                | undefined;
            const Component = components?.[config.bundleName];
            if (Component) {
                setSubApp(() => Component);
            } else {
                setError(
                    `Component "${config.bundleName}" not found. ` +
                    'Make sure the sub-system bundle is loaded first.',
                );
            }
        } catch (e: any) {
            setError(e.message);
        }
    }, [config.bundleName]);

    return (
        <View style={styles.container}>
            {/* Navigation bar */}
            <View style={styles.navBar}>
                <TouchableOpacity onPress={onGoBack} style={styles.backBtn}>
                    <Text style={styles.backText}>{'< Back'}</Text>
                </TouchableOpacity>
                <Text style={styles.navTitle}>{config.displayName}</Text>
                <View style={styles.backBtn} />
            </View>

            {/* Sub-system content */}
            <View style={styles.content}>
                {error ? (
                    <View style={styles.errorBox}>
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                ) : SubApp ? (
                    <SubApp />
                ) : (
                    <LoadingOverlay />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    navBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: Colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    backBtn: {
        width: 70,
    },
    backText: {
        fontSize: 16,
        color: Colors.primary,
    },
    navTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: Colors.text,
    },
    content: {
        flex: 1,
    },
    errorBox: {
        margin: 20,
        padding: 16,
        backgroundColor: '#FEE2E2',
        borderRadius: 8,
    },
    errorText: {
        color: Colors.error,
        fontSize: 14,
    },
});
