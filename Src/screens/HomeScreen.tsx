import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Modal,
    TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useCart, getStaticProducts, Product } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const translations = {
    en: {
        homeTitle: 'Home',
        settingsTitle: 'Settings',
        language: 'Language',
        english: 'English',
        arabic: 'Arabic',
    },
    ar: {
        homeTitle: 'الرئيسية',
        settingsTitle: 'الإعدادات',
        language: 'اللغة',
        english: 'الإنجليزية',
        arabic: 'العربية',
    },
};

const BASE_PRODUCTS = getStaticProducts();

const HomeScreen: React.FC<Props> = ({ navigation }) => {
    const { cartCount, addToCart, isInCart, language, setLanguage } = useCart();
    const t = translations[language];

    const [settingsVisible, setSettingsVisible] = useState(false);
    const [loopedData, setLoopedData] = useState<Product[]>(BASE_PRODUCTS);

    useEffect(() => {
        setLoopedData(BASE_PRODUCTS);
    }, []);

    const handleEndReached = () => {
        setLoopedData(prev => [...prev, ...BASE_PRODUCTS]);
    };

    const renderItem = ({ item, index }: { item: Product; index: number }) => {
        const displayIndex = index + 1;

        return (
            <ProductCard
                product={item}
                isAdded={isInCart(item.id)}
                onAdd={() => addToCart({ ...item, displayIndex })}
                displayIndex={displayIndex}
                language={language}
            />
        );
    };

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>


                <View style={styles.header}>
                    <View style={styles.headerSide} />
                    <Text style={styles.headerTitle}>{t.homeTitle}</Text>

                    <View style={[styles.headerSide, styles.headerRight]}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Cart')}
                            style={styles.iconContainer}
                            testID="cart_icon"
                            accessibilityLabel="cart_icon"
                        >
                            <Text style={styles.iconText}>🛒</Text>
                            {cartCount > 0 && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{cartCount}</Text>
                                </View>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setSettingsVisible(true)}
                            style={styles.iconContainer}
                            testID="settings_icon"
                            accessibilityLabel="settings_icon"
                        >
                            <Text style={styles.iconText}>⚙️</Text>
                        </TouchableOpacity>
                    </View>
                </View>


                <FlatList
                    contentContainerStyle={styles.listContent}
                    data={loopedData}
                    keyExtractor={(_, index) => index.toString()}
                    numColumns={2}
                    renderItem={renderItem}
                    onEndReached={handleEndReached}
                    onEndReachedThreshold={0.5}
                    showsVerticalScrollIndicator={false}
                />


                <Modal
                    visible={settingsVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setSettingsVisible(false)}
                >
                    <View style={styles.modalBackdrop}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>{t.settingsTitle}</Text>
                            <Text style={styles.modalSubtitle}>{t.language}</Text>

                            <TouchableOpacity
                                style={[
                                    styles.languageOption,
                                    language === 'en' && styles.languageOptionActive,
                                ]}
                                onPress={() => setLanguage('en')}
                                testID="language_option_en"
                                accessibilityLabel="language_option_en"
                            >
                                <Text style={styles.languageOptionText}>{t.english}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.languageOption,
                                    language === 'ar' && styles.languageOptionActive,
                                ]}
                                onPress={() => setLanguage('ar')}
                                testID="language_option_ar"
                                accessibilityLabel="language_option_ar"
                            >
                                <Text style={styles.languageOptionText}>{t.arabic}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.modalCloseButton}
                                onPress={() => setSettingsVisible(false)}
                                testID="settings_close_button"
                                accessibilityLabel="settings_close_button"
                            >
                                <Text style={styles.modalCloseButtonText}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#F5F5F5' },
    container: { flex: 1 },
    header: {
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ddd',
        backgroundColor: '#fff',
    },
    headerSide: { width: 80, flexDirection: 'row', alignItems: 'center' },
    headerRight: { justifyContent: 'flex-end' },
    headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700' },
    iconContainer: { marginLeft: 12 },
    iconText: { fontSize: 22 },
    badge: {
        position: 'absolute',
        top: -4,
        right: -6,
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#FF3B30',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
    },
    badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
    listContent: { paddingHorizontal: 8, paddingVertical: 8 },

    modalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        borderRadius: 16,
        padding: 16,
        backgroundColor: '#fff',
    },
    modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
    modalSubtitle: { fontSize: 14, marginBottom: 12 },
    languageOption: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 8,
    },
    languageOptionActive: { borderColor: '#007AFF', backgroundColor: '#E5F0FF' },
    languageOptionText: { fontSize: 14 },
    modalCloseButton: {
        marginTop: 12,
        alignSelf: 'flex-end',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: '#007AFF',
    },
    modalCloseButtonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});

export default HomeScreen;
