import { useCart } from '@/contexts/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Cushion Skintifice",
    price: "Rp150.000",
    image: "https://images.unsplash.com/photo-1616394584738-42a5b2b6eae7?w=500",
  },
  {
    id: 2,
    name: "Blush On Natural Pink",
    price: "Rp60.000",
    image: "https:assets//images/photo-1600185365483-26d7a4cc7519?w=500",
  },
  {
    id: 3,
    name: "Cushion Matte Finish",
    price: "Rp120.000",
    image: "https://images.unsplash.com/photo-1596464716121-9f23a5c7c8c9?w=500",
  },
  {
    id: 4,
    name: "Mascara Volume Lash",
    price: "Rp75.000",
    image: "https://images.unsplash.com/photo-1595433562696-a8f1f9b0a6b1?w=500",
  },
  {
    id: 5,
    name: "Eyeshadow Palette",
    price: "Rp95.000",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
  },
  {
    id: 6,
    name: "Foundation Dewy Finish",
    price: "Rp85.000",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
  },
  {
    id: 7,
    name: "Lipstick Matte Red",
    price: "Rp55.000",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
  },
  {
    id: 8,
    name: "Highlighter Gold Shimmer",
    price: "Rp65.000",
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
  },
  {
    id: 9,
    name: "Setting Spray Matte",
    price: "Rp70.000",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
  },
  {
    id: 10,
    name: "Concealer Full Coverage",
    price: "Rp50.000",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
  },
  {
    id: 11,
    name: "Eyeliner Waterproof",
    price: "Rp40.000",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
  },
  {
    id: 12,
    name: "Bronzer Natural Tan",
    price: "Rp80.000",
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
  },
  {
    id: 13,
    name: "Primer Pore Minimizing",
    price: "Rp90.000",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
  },
  {
    id: 14,
    name: "Lip Gloss Clear Shine",
    price: "Rp35.000",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
  },
  {
    id: 15,
    name: "Powder Translucent",
    price: "Rp60.000",
    image: "https://images.unsplash.com/photo-1595433562696-a8f1f9b0a6b1?w=500",
  },
];

export default function Explore() {
  const router = useRouter();
  const { addToCart } = useCart();
  
  const handleAddToCart = (product: Product) => {
    console.log('Button clicked, adding to cart...');
    // Add product to cart
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    // Navigate to cart tab
    router.push('/(tabs)/cart');
    console.log('Added to cart:', product.name);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Produk Makeup Terbaru 💋</Text>
        
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <View key={product.id} style={styles.card}>
              <Image 
                source={{ uri: product.image }} 
                style={styles.productImage}
                resizeMode="cover"
              />
              <View style={styles.cardContent}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productPrice}>{product.price}</Text>
              </View>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => handleAddToCart(product)}
                activeOpacity={0.8}
              >
                <Ionicons name="cart" size={16} color="white" />
                <Text style={styles.buttonText}>Tambah ke Keranjang</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fce7f3',
  },
  container: {
    flex: 1,
    backgroundColor: '#fce7f3',
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    marginBottom: 20,
    paddingHorizontal: 20,
    textShadowColor: '#ff69b4',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    shadowColor: '#ff69b4',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  productImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  cardContent: {
    padding: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#db2777',
  },
  addButton: {
    backgroundColor: '#ec4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 8,
    gap: 6,
    shadowColor: '#ec4899',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
});
