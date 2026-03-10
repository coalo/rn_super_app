import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { SubSystemConfig, BundleLoadStatus } from '../../shared/types';
import { Colors } from '../../shared/theme';

interface Props {
    config: SubSystemConfig;
    status: BundleLoadStatus;
    onPress: (config: SubSystemConfig) => void;
}

export const SubSystemCard: React.FC<Props> = ({ config, status, onPress }) => {
    const isLoading = status === 'loading';

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress(config)}
            disabled={isLoading}
            activeOpacity={0.7}>
            <Text style={styles.icon}>{config.icon}</Text>
            <View style={styles.info}>
                <Text style={styles.name}>{config.displayName}</Text>
                <Text style={styles.desc}>{config.description}</Text>
            </View>
            <View style={styles.statusArea}>
                {isLoading && <ActivityIndicator size="small" color={Colors.primary} />}
                {status === 'loaded' && <View style={styles.loadedDot} />}
                {status === 'error' && <Text style={styles.errorText}>!</Text>}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    icon: {
        fontSize: 32,
        marginRight: 14,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 17,
        fontWeight: '600',
        color: Colors.text,
    },
    desc: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    statusArea: {
        width: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadedDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: Colors.success,
    },
    errorText: {
        color: Colors.error,
        fontWeight: '700',
        fontSize: 16,
    },
});
