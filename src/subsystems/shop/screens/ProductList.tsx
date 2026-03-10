import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
} from 'react-native';

interface Product {
    id: string;
    name: string;
    price: string;
    image: string;
}

const products: Product[] = [
    { id: '1', name: 'Wireless Headphones', price: '$59.99', image: '🎧' },
    { id: '2', name: 'Smart Watch', price: '$199.99', image: '⌚' },
    { id: '3', name: 'Portable Speaker', price: '$39.99', image: '🔊' },
    { id: '4', name: 'Phone Case', price: '$14.99', image: '📱' },
    { id: '5', name: 'USB-C Cable', price: '$9.99', image: '🔌' },
    { id: '6', name: 'Laptop Stand', price: '$49.99', image: '💻' },
];

const ProductList: React.FC = () => {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Products</Text>
            <FlatList
                data={products}
                numColumns={2}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.grid}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[
                            styles.card,
                            selected === item.id && styles.cardSelected,
                        ]}
                        onPress={() => setSelected(item.id)}
                        activeOpacity={0.7}>
                        <Text style={styles.emoji}>{item.image}</Text>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.price}>{item.price}</Text>
                    </TouchableOpacity>
                )}
            />
            {selected && (
                <View style={styles.detail}>
                    <Text style={styles.detailText}>
                        Selected: {products.find(p => p.id === selected)?.name}
                    </Text>
                </View>
            )}
        </View>
    );
};

export default ProductList;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F7FA' },
    heading: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1A1A2E',
        padding: 20,
        paddingBottom: 10,
    },
    grid: { paddingHorizontal: 12 },
    card: {
        flex: 1,
        margin: 8,
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    cardSelected: { borderColor: '#7B61FF', borderWidth: 2 },
    emoji: { fontSize: 36, marginBottom: 8 },
    name: { fontSize: 14, fontWeight: '600', color: '#1A1A2E', textAlign: 'center' },
    price: { fontSize: 15, fontWeight: '700', color: '#7B61FF', marginTop: 4 },
    detail: {
        padding: 16,
        backgroundColor: '#EDE9FE',
        margin: 16,
        borderRadius: 8,
    },
    detailText: { fontSize: 15, color: '#4C1D95', fontWeight: '500' },
});
