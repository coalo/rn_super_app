import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { Colors } from '../../shared/theme';

interface Props {
    message?: string;
}

export const LoadingOverlay: React.FC<Props> = ({
    message = 'Loading sub-system...',
}) => (
    <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.text}>{message}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.92)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
    },
    text: {
        marginTop: 14,
        fontSize: 15,
        color: Colors.textSecondary,
    },
});
