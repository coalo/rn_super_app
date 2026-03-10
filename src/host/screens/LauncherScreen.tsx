import React, { useCallback, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Alert,
} from 'react-native';
import { SubSystemConfig, BundleLoadStatus } from '../../shared/types';
import { bundleRegistry } from '../services/BundleRegistry';
import { bundleLoader } from '../services/BundleLoader';
import { SubSystemCard } from '../components/SubSystemCard';
import { Colors } from '../../shared/theme';

interface Props {
    onNavigateToSubSystem: (config: SubSystemConfig) => void;
}

export const LauncherScreen: React.FC<Props> = ({ onNavigateToSubSystem }) => {
    const subsystems = bundleRegistry.getAll();
    const [statuses, setStatuses] = useState<Record<string, BundleLoadStatus>>(
        {},
    );

    const handlePress = useCallback(
        async (config: SubSystemConfig) => {
            const { name } = config;

            // Already loaded -> navigate directly
            if (bundleLoader.isLoaded(name)) {
                onNavigateToSubSystem(config);
                return;
            }

            // Start loading
            setStatuses(prev => ({ ...prev, [name]: 'loading' }));

            try {
                await bundleLoader.load(config);
                setStatuses(prev => ({ ...prev, [name]: 'loaded' }));
                onNavigateToSubSystem(config);
            } catch (err: any) {
                setStatuses(prev => ({ ...prev, [name]: 'error' }));
                Alert.alert(
                    'Load Failed',
                    `Could not load ${config.displayName}: ${err.message}`,
                );
            }
        },
        [onNavigateToSubSystem],
    );

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.header}>
                <Text style={styles.title}>Super App</Text>
                <Text style={styles.subtitle}>Select a sub-system to launch</Text>
            </View>
            <FlatList
                data={subsystems}
                keyExtractor={item => item.name}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <SubSystemCard
                        config={item}
                        status={statuses[item.name] ?? 'idle'}
                        onPress={handlePress}
                    />
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.text,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 4,
    },
    list: {
        padding: 20,
    },
});
