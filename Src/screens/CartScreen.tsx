import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useCart } from '../context/CartContext';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

const translations = {
    en: {
        cartTitle: 'Cart',
        empty: 'Your cart is empty.',
    },
    ar: {
        cartTitle: 'السلة',
        empty: 'سلتك فارغة.',
    },
};

const CartScreen: React.FC<Props> = ({ navigation }) => {
    const { cartItems, removeFromCart, language } = useCart();
    const t = translations[language];

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                        testID="back_to_home_button"
                        accessibilityLabel="back_to_home_button"
                    >
                        <Text style={styles.backText}>←</Text>
                    </TouchableOpacity>

                    <Text style={styles.headerTitle}>{t.cartTitle}</Text>

                    <View style={styles.headerRight} />
                </View>
                {cartItems.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>{t.empty}</Text>
                    </View>
                ) : (
                    <FlatList
                        data={cartItems}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.listContent}
                        renderItem={({ item }) => (
                            <View style={styles.cartItem}>

                                <Image
                                    source={{ uri: item.image }}
                                    style={styles.productImage}
                                    resizeMode="cover"
                                />

                                <View style={styles.infoContainer}>
                                    <Text style={styles.cartItemTitle} numberOfLines={1}>
                                        {item.name}
                                    </Text>
                                    <Text style={styles.cartItemPrice}>₹{item.price}</Text>
                                </View>

            
                                <TouchableOpacity
                                    onPress={() => removeFromCart(item.id)}
                                    style={styles.deleteButton}
                                    testID={`cart_item_delete_${item.displayIndex}`}
                                    accessibilityLabel={`cart_item_delete_${item.displayIndex}`}
                                >
                                    <Text style={styles.deleteText}>🗑️</Text>
                                </TouchableOpacity>

                            </View>
                        )}
                    />
                )}

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#F5F5F5' },
    container: { flex: 1 },

    /* HEADER */
    header: {
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ddd',
        backgroundColor: '#fff',
    },
    backButton: { width: 40, alignItems: 'flex-start' },
    backText: { fontSize: 22 },
    headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700' },
    headerRight: { width: 40 },

    /* LIST */
    listContent: { padding: 12 },

    /* CART ITEM */
    cartItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 14,
        backgroundColor: '#fff',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 3,
    },

    productImage: {
        width: 65,
        height: 65,
        borderRadius: 12,
        backgroundColor: '#eee',
        marginRight: 12,
    },

    infoContainer: { flex: 1 },

    cartItemTitle: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 4,
        color: '#222',
    },

    cartItemPrice: {
        fontSize: 14,
        color: '#007AFF',
        fontWeight: '600',
    },

    deleteButton: { paddingHorizontal: 8, paddingVertical: 4 },
    deleteText: { fontSize: 22 },

    /* EMPTY VIEW */
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: { fontSize: 16, color: '#666' },
});

export default CartScreen;
