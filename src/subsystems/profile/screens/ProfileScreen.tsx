import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const ProfileScreen: React.FC = () => (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>john.doe@superapp.com</Text>

        {[
            { label: 'Orders', value: '12' },
            { label: 'Wishlist', value: '5' },
            { label: 'Coupons', value: '3' },
        ].map(item => (
            <View key={item.label} style={styles.row}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text style={styles.rowValue}>{item.value}</Text>
            </View>
        ))}
    </ScrollView>
);

export default ProfileScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F7FA' },
    content: { padding: 20, alignItems: 'center' },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#4A90D9',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        marginTop: 20,
    },
    avatarText: { fontSize: 28, fontWeight: '700', color: '#FFF' },
    name: { fontSize: 22, fontWeight: '700', color: '#1A1A2E' },
    email: { fontSize: 14, color: '#6B7280', marginBottom: 24 },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#FFF',
        width: '100%',
        padding: 16,
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    rowLabel: { fontSize: 16, color: '#1A1A2E' },
    rowValue: { fontSize: 16, fontWeight: '600', color: '#4A90D9' },
});
