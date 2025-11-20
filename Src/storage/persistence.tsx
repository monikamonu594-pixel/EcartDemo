import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, AppLanguage } from '../Context/CartContext';

const CART_STORAGE_KEY = '@cart_items';
const LANGUAGE_STORAGE_KEY = '@app_language';

export const saveCartToStorage = async (items: CartItem[]) => {
  try {
    await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Failed to save cart:', e);
  }
};

export const loadCartFromStorage = async (): Promise<CartItem[]> => {
  try {
    const value = await AsyncStorage.getItem(CART_STORAGE_KEY);
    if (!value) return [];
    return JSON.parse(value);
  } catch (e) {
    console.warn('Failed to load cart:', e);
    return [];
  }
};

export const saveLanguageToStorage = async (lang: AppLanguage) => {
  try {
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch (e) {
    console.warn('Failed to save language:', e);
  }
};

export const loadLanguageFromStorage = async (): Promise<AppLanguage> => {
  try {
    const value = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (value === 'ar') return 'ar';
    return 'en';
  } catch {
    return 'en';
  }
};
