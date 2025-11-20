import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Product } from '../context/CartContext';

interface Props {
  product: Product;
  isAdded: boolean;
  onAdd: () => void;
  displayIndex: number;
  language: string;
}

const ProductCard: React.FC<Props> = ({
  product,
  isAdded,
  onAdd,
  displayIndex,
  language,
}) => {
  return (
    <View style={styles.card}>
    
      <Image
        source={{
          uri: product.image || 'https://via.placeholder.com/150',
        }}
        style={styles.image}
        resizeMode="cover"
      />

      
      <Text style={styles.title} numberOfLines={1}>
        {product.name}
      </Text>

      <Text style={styles.price}>₹{product.price}</Text>

   
      <TouchableOpacity
        style={[styles.button, isAdded && styles.buttonAdded]}
        onPress={onAdd}
       testID={`product_${displayIndex}_add_button`} 
        accessibilityLabel={`product_${displayIndex}_add_button`}
      >
        <Text style={[styles.buttonText, isAdded && styles.buttonTextAdded]}>
          {isAdded ? (language === 'ar' ? 'تمت الإضافة' : 'Added') : (language === 'ar' ? 'أضف إلى السلة' : 'Add To Cart')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    backgroundColor: '#fff',
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#f1f1f1',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 10,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  buttonAdded: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  buttonTextAdded: {
    color: '#fff',
  },
});

export default ProductCard;
