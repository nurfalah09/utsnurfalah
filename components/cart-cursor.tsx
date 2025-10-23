import React, { useEffect, useState } from 'react';
import { Alert, Animated, StyleSheet, View } from 'react-native';

export default function MemberRegistration() {
  const [isVisible, setIsVisible] = useState(false);
  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    if (isVisible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    } else {
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [isVisible]);

  const handlePress = () => {
    setIsVisible(!isVisible);
  };

  const handleMemberRegistration = () => {
    Alert.alert(
      'Daftar Member Makeup',
      'Selamat datang! Silakan isi formulir pendaftaran untuk menjadi member kami dan dapatkan akses eksklusif ke produk makeup terbaru.',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Daftar Sekarang', onPress: () => console.log('Member registration initiated') }
      ]
    );
  };

  return (
    <View style={styles.container}>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 50,
  },
  triggerButton: {
    backgroundColor: 'white',
    borderRadius: 25,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  memberIcon: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#FF69B4',
    borderRadius: 15,
    padding: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
