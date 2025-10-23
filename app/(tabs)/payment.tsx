import { useCart } from '@/contexts/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Payment() {
  const router = useRouter();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Address and shipping states
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: ''
  });
  const [selectedShipping, setSelectedShipping] = useState<string>('');

  const paymentMethods = [
    {
      id: 'bank_transfer',
      name: 'Bank Transfer',
      icon: 'card-outline',
      description: 'Transfer ke rekening BCA/Mandiri'
    },
    {
      id: 'e_wallet',
      name: 'E-Wallet',
      icon: 'phone-portrait-outline',
      description: 'DANA, OVO, GoPay, Shopeepay'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: 'cash-outline',
      description: 'Bayar saat barang diterima'
    }
  ];

  const shippingOptions = [
    {
      id: 'regular',
      name: 'Regular Shipping',
      price: 15000,
      duration: '3-5 hari',
      description: 'Pengiriman standar'
    },
    {
      id: 'express',
      name: 'Express Shipping',
      price: 25000,
      duration: '1-2 hari',
      description: 'Pengiriman cepat'
    },
    {
      id: 'same_day',
      name: 'Same Day Delivery',
      price: 35000,
      duration: 'Hari yang sama',
      description: 'Pengiriman hari yang sama'
    }
  ];

  const handlePayment = () => {
    if (!selectedPayment) {
      Alert.alert('Peringatan', 'Pilih metode pembayaran terlebih dahulu');
      return;
    }

    if (!selectedShipping) {
      Alert.alert('Peringatan', 'Pilih metode pengiriman terlebih dahulu');
      return;
    }

    if (!address.name || !address.phone || !address.address || !address.city) {
      Alert.alert('Peringatan', 'Lengkapi alamat pengiriman terlebih dahulu');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Pembayaran Berhasil! 🎉',
        'Pesanan Anda sedang diproses. Terima kasih telah berbelanja!',
        [
          {
            text: 'OK',
            onPress: () => {
              clearCart();
              router.push('/(tabs)/explore');
            }
          }
        ]
      );
    }, 2000);
  };

  const formatPrice = (price: number) => {
    return `Rp${price.toLocaleString('id-ID')}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Pembayaran 💳</Text>
        
        {/* Address Form */}
        <View style={styles.addressSection}>
          <Text style={styles.sectionTitle}>Alamat Pengiriman</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nama Penerima</Text>
            <TextInput
              style={styles.input}
              value={address.name}
              onChangeText={(text) => setAddress({...address, name: text})}
              placeholder="Masukkan nama penerima"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>No. Telepon</Text>
            <TextInput
              style={styles.input}
              value={address.phone}
              onChangeText={(text) => setAddress({...address, phone: text})}
              placeholder="08xxxxxxxxxx"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Alamat Lengkap</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={address.address}
              onChangeText={(text) => setAddress({...address, address: text})}
              placeholder="Masukkan alamat lengkap"
              placeholderTextColor="#999"
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.rowInput}>
            <View style={[styles.inputGroup, {flex: 1, marginRight: 8}]}>
              <Text style={styles.label}>Kota</Text>
              <TextInput
                style={styles.input}
                value={address.city}
                onChangeText={(text) => setAddress({...address, city: text})}
                placeholder="Jakarta"
                placeholderTextColor="#999"
              />
            </View>
            <View style={[styles.inputGroup, {flex: 1, marginLeft: 8}]}>
              <Text style={styles.label}>Kode Pos</Text>
              <TextInput
                style={styles.input}
                value={address.postalCode}
                onChangeText={(text) => setAddress({...address, postalCode: text})}
                placeholder="12345"
                placeholderTextColor="#999"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Catatan (Opsional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={address.notes}
              onChangeText={(text) => setAddress({...address, notes: text})}
              placeholder="Catatan untuk kurir"
              placeholderTextColor="#999"
              multiline
              numberOfLines={2}
            />
          </View>
        </View>

        {/* Shipping Options */}
        <View style={styles.shippingSection}>
          <Text style={styles.sectionTitle}>Metode Pengiriman</Text>
          {shippingOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.shippingOption,
                selectedShipping === option.id && styles.shippingOptionSelected
              ]}
              onPress={() => setSelectedShipping(option.id)}
            >
              <View style={styles.shippingContent}>
                <Ionicons 
                  name="car-outline" 
                  size={24} 
                  color={selectedShipping === option.id ? '#ec4899' : '#6b7280'} 
                />
                <View style={styles.shippingInfo}>
                  <Text style={[
                    styles.shippingName,
                    selectedShipping === option.id && styles.shippingNameSelected
                  ]}>
                    {option.name}
                  </Text>
                  <Text style={styles.shippingDescription}>
                    {option.description} • {option.duration}
                  </Text>
                </View>
                <Text style={styles.shippingPrice}>
                  {formatPrice(option.price)}
                </Text>
              </View>
              {selectedShipping === option.id && (
                <Ionicons name="checkmark-circle" size={24} color="#ec4899" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.orderSummary}>
          <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <Image 
                source={{ uri: item.image }} 
                style={styles.itemImage}
                resizeMode="cover"
              />
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
            </View>
          ))}
          
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalPrice}>{formatPrice(getTotalPrice())}</Text>
          </View>
          
          {selectedShipping && (
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>Ongkir</Text>
              <Text style={styles.totalPrice}>
                {formatPrice(shippingOptions.find(s => s.id === selectedShipping)?.price || 0)}
              </Text>
            </View>
          )}
          
          <View style={[styles.totalContainer, styles.finalTotal]}>
            <Text style={styles.finalTotalLabel}>Total Pembayaran</Text>
            <Text style={styles.finalTotalPrice}>
              {formatPrice(getTotalPrice() + (selectedShipping ? shippingOptions.find(s => s.id === selectedShipping)?.price || 0 : 0))}
            </Text>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.paymentSection}>
          <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPayment === method.id && styles.paymentMethodSelected
              ]}
              onPress={() => setSelectedPayment(method.id)}
            >
              <View style={styles.paymentMethodContent}>
                <Ionicons 
                  name={method.icon as any} 
                  size={24} 
                  color={selectedPayment === method.id ? '#ec4899' : '#6b7280'} 
                />
                <View style={styles.paymentMethodInfo}>
                  <Text style={[
                    styles.paymentMethodName,
                    selectedPayment === method.id && styles.paymentMethodNameSelected
                  ]}>
                    {method.name}
                  </Text>
                  <Text style={styles.paymentMethodDescription}>
                    {method.description}
                  </Text>
                </View>
              </View>
              {selectedPayment === method.id && (
                <Ionicons name="checkmark-circle" size={24} color="#ec4899" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment Button */}
        <TouchableOpacity 
          style={[
            styles.payButton,
            (!selectedPayment || isProcessing) && styles.payButtonDisabled
          ]}
          onPress={handlePayment}
          disabled={!selectedPayment || isProcessing}
          activeOpacity={0.8}
        >
          {isProcessing ? (
            <Text style={styles.payButtonText}>Memproses Pembayaran...</Text>
          ) : (
            <>
              <Ionicons name="card" size={20} color="white" />
              <Text style={styles.payButtonText}>Bayar Sekarang</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color="#6b7280" />
          <Text style={styles.backButtonText}>Kembali ke Keranjang</Text>
        </TouchableOpacity>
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
  orderSummary: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  itemQuantity: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#db2777',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 2,
    borderTopColor: '#ec4899',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#db2777',
  },
  paymentSection: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    marginBottom: 12,
    backgroundColor: 'white',
  },
  paymentMethodSelected: {
    borderColor: '#ec4899',
    backgroundColor: '#fdf2f8',
  },
  paymentMethodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentMethodInfo: {
    marginLeft: 12,
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  paymentMethodNameSelected: {
    color: '#ec4899',
  },
  paymentMethodDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  payButton: {
    backgroundColor: '#ec4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    margin: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#ec4899',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  payButtonDisabled: {
    backgroundColor: '#d1d5db',
    shadowOpacity: 0,
  },
  payButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    margin: 16,
    gap: 8,
  },
  backButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '500',
  },
  // Address and Shipping Styles
  addressSection: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  rowInput: {
    flexDirection: 'row',
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  shippingSection: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  shippingOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    marginBottom: 12,
    backgroundColor: 'white',
  },
  shippingOptionSelected: {
    borderColor: '#ec4899',
    backgroundColor: '#fdf2f8',
  },
  shippingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  shippingInfo: {
    marginLeft: 12,
    flex: 1,
  },
  shippingName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  shippingNameSelected: {
    color: '#ec4899',
  },
  shippingDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  shippingPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#db2777',
    marginRight: 8,
  },
  finalTotal: {
    borderTopWidth: 2,
    borderTopColor: '#ec4899',
    paddingTop: 16,
    marginTop: 8,
  },
  finalTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
  },
  finalTotalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#db2777',
  },
});
