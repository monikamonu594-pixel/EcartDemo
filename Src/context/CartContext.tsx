import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadCartFromStorage, saveCartToStorage, loadLanguageFromStorage, saveLanguageToStorage } from '../storage/persistence';

export type AppLanguage = 'en' | 'ar';

export type Product = {
  id: string;
  name: string;
  price: number;
   image: string;
};

export type CartItem = Product;

type CartContextValue = {
  cartItems: CartItem[];
  cartCount: number;
  language: AppLanguage;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  isInCart: (productId: string) => boolean;
  setLanguage: (lang: AppLanguage) => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

// const STATIC_PRODUCTS: Product[] = Array.from({ length: 20 }).map((_, index) => ({
//   id: String(index + 1),
//   name: `Product ${index + 1}`,
//   price: (index + 1) * 10,
// }));


const STATIC_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nike Running Shoes',
    price: 1299,
    image: 'https://picsum.photos/id/21/400/400',
  },
  {
    id: '2',
    name: 'Blue Denim Jacket',
    price: 1999,
    image: 'https://picsum.photos/id/30/400/400',
  },
  {
    id: '3',
    name: 'Wireless Headphones',
    price: 999,
    image: 'https://picsum.photos/id/1080/400/400',
  },
  {
    id: '4',
    name: 'Digital Smartwatch',
    price: 1599,
    image: 'https://picsum.photos/id/1062/400/400',
  },
  {
    id: '5',
    name: 'Leather Wallet',
    price: 499,
    image: 'https://picsum.photos/id/1060/400/400',
  },
  {
    id: '6',
    name: 'Sports Backpack',
    price: 899,
    image: 'https://picsum.photos/id/180/400/400',
  },
  {
    id: '7',
    name: 'Bluetooth Speaker',
    price: 1299,
    image: 'https://picsum.photos/id/237/400/400',
  },
  {
    id: '8',
    name: 'Casual Sunglasses',
    price: 699,
    image: 'https://picsum.photos/id/60/400/400',
  },
  {
    id: '9',
    name: 'Cotton T-shirt',
    price: 299,
    image: 'https://picsum.photos/id/1011/400/400',
  },
  {
    id: '10',
    name: 'Formal Shoes',
    price: 1599,
    image: 'https://picsum.photos/id/1044/400/400',
  },
  {
    id: '11',
    name: 'Travel Duffle Bag',
    price: 1799,
    image: 'https://picsum.photos/id/1010/400/400',
  },
  {
    id: '12',
    name: 'Elegant Wristwatch',
    price: 2199,
    image: 'https://picsum.photos/id/1041/400/400',
  },
  {
    id: '13',
    name: 'Sports Cap',
    price: 199,
    image: 'https://picsum.photos/id/1005/400/400',
  },
  {
    id: '14',
    name: 'Powerbank 20,000mAh',
    price: 1299,
    image: 'https://picsum.photos/id/1021/400/400',
  },
  {
    id: '15',
    name: 'Wireless Mouse',
    price: 499,
    image: 'https://picsum.photos/id/100/400/400',
  },
  {
    id: '16',
    name: 'Laptop Stand',
    price: 699,
    image: 'https://picsum.photos/id/55/400/400',
  },
  {
    id: '17',
    name: 'Water Bottle',
    price: 149,
    image: 'https://picsum.photos/id/29/400/400',
  },
  {
    id: '18',
    name: 'Gym Gloves',
    price: 249,
    image: 'https://picsum.photos/id/28/400/400',
  },
  {
    id: '19',
    name: 'Gaming Keyboard',
    price: 1399,
    image: 'https://picsum.photos/id/83/400/400',
  },
  {
    id: '20',
    name: 'Earbuds Case',
    price: 199,
    image: 'https://picsum.photos/id/94/400/400',
  },
];


export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
};

export const getStaticProducts = () => STATIC_PRODUCTS;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [language, setLanguageState] = useState<AppLanguage>('en');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hydrate = async () => {
      const [storedCart, storedLang] = await Promise.all([
        loadCartFromStorage(),
        loadLanguageFromStorage(),
      ]);
      setCartItems(storedCart);
      setLanguageState(storedLang);
      setHydrated(true);
    };

    hydrate();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveCartToStorage(cartItems);
  }, [cartItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveLanguageToStorage(language);
  }, [language, hydrated]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) return prev;
      return [...prev, product];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const isInCart = (productId: string) => {
    return cartItems.some(item => item.id === productId);
  };

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
  };

  const value: CartContextValue = {
    cartItems,
    cartCount: cartItems.length,
    language,
    addToCart,
    removeFromCart,
    isInCart,
    setLanguage,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
