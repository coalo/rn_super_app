import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const feedItems = [
    { id: '1', title: 'Welcome to Super App', body: 'Your one-stop platform for everything.' },
    { id: '2', title: 'New Shop Items Available', body: 'Check out the latest arrivals in the Shop.' },
    { id: '3', title: 'Profile Tips', body: 'Complete your profile to unlock more features.' },
];

const HomeScreen: React.FC = () => (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Home Feed</Text>
        {feedItems.map(item => (
            <View key={item.id} style={styles.card}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardBody}>{item.body}</Text>
            </View>
        ))}
    </ScrollView>
);

export default HomeScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F7FA' },
    content: { padding: 20 },
    heading: { fontSize: 22, fontWeight: '700', marginBottom: 16, color: '#1A1A2E' },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 10,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    cardTitle: { fontSize: 16, fontWeight: '600', color: '#1A1A2E' },
    cardBody: { fontSize: 14, color: '#6B7280', marginTop: 4 },
});
