import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Animated, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    telepon: '',
    alamat: '',
    jenisMember: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  const memberTypes = ['Regular', 'VIP', 'Premium'];

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    if (Object.values(formData).some((val) => val === '')) {
      Alert.alert('Error', 'Harap isi semua data dengan lengkap!');
      return;
    }
    
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
    
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      nama: '',
      email: '',
      telepon: '',
      alamat: '',
      jenisMember: '',
    });
    fadeAnim.setValue(0);
  };

  return (
    <ParallaxScrollView
        headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
        headerImage={
          <Image
            source={require('@/assets/images/backround.jpg')}
            style={styles.reactLogo}
          />
        }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={styles.pinkTitle}>SkinMakeUP</ThemedText>
      </ThemedView>
      
      {/* Local feature image from assets/images */}
      <ThemedView style={styles.featureImageContainer}>
        
      </ThemedView>
      
      <ThemedView style={styles.memberSection}>
        <ThemedView style={styles.memberHeader}>
          <IconSymbol name="person.2.fill" size={32} color="#db2777" />
          <ThemedText type="subtitle" style={styles.memberSectionTitle}>Daftarkan Member Anda 💋</ThemedText>
        </ThemedView>
        
        <ThemedView style={styles.memberBenefits}>
          <ThemedView style={styles.benefitItem}>
            <IconSymbol name="star.fill" size={20} color="#FFD700" />
            <ThemedText style={styles.benefitText}>Diskon khusus untuk member</ThemedText>
          </ThemedView>
          <ThemedView style={styles.benefitItem}>
            <IconSymbol name="gift.fill" size={20} color="#FF69B4" />
            <ThemedText style={styles.benefitText}>Hadiah ulang tahun eksklusif</ThemedText>
          </ThemedView>
          <ThemedView style={styles.benefitItem}>
            <IconSymbol name="bell.fill" size={20} color="#32CD32" />
            <ThemedText style={styles.benefitText}>Notifikasi produk terbaru</ThemedText>
          </ThemedView>
        </ThemedView>
        
        {!submitted ? (
          <ThemedView style={styles.form}>
            <ThemedView style={styles.inputGroup}>
              <Text style={styles.label}>Nama Lengkap</Text>
              <TextInput
                style={styles.input}
                value={formData.nama}
                onChangeText={(value) => handleChange('nama', value)}
                placeholder="Masukkan nama lengkap"
                placeholderTextColor="#999"
              />
            </ThemedView>

            <ThemedView style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(value) => handleChange('email', value)}
                placeholder="Masukkan email aktif"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </ThemedView>

            <ThemedView style={styles.inputGroup}>
              <Text style={styles.label}>No. Telepon</Text>
              <TextInput
                style={styles.input}
                value={formData.telepon}
                onChangeText={(value) => handleChange('telepon', value)}
                placeholder="08xxxxxxxxxx"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
            </ThemedView>

            <ThemedView style={styles.inputGroup}>
              <Text style={styles.label}>Alamat</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.alamat}
                onChangeText={(value) => handleChange('alamat', value)}
                placeholder="Masukkan alamat lengkap"
                placeholderTextColor="#999"
                multiline
                numberOfLines={3}
              />
            </ThemedView>

            <ThemedView style={styles.inputGroup}>
              <Text style={styles.label}>Jenis Member</Text>
              <View style={styles.memberTypeContainer}>
                {memberTypes.map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.memberTypeButton,
                      formData.jenisMember === type && styles.memberTypeButtonSelected,
                    ]}
                    onPress={() => handleChange('jenisMember', type)}
                  >
                    <Text
                      style={[
                        styles.memberTypeText,
                        formData.jenisMember === type && styles.memberTypeTextSelected,
                      ]}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ThemedView>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>Daftar Sekarang</Text>
            </TouchableOpacity>
          </ThemedView>
        ) : (
          <Animated.View style={[styles.successContainer, { opacity: fadeAnim }]}>
            <Text style={styles.successTitle}>
              Terima kasih, {formData.nama}! 💕
            </Text>
            <Text style={styles.successText}>
              Kamu telah terdaftar sebagai <Text style={styles.bold}>{formData.jenisMember}</Text> member.
            </Text>
            <Text style={styles.successEmail}>
              Kami akan mengirim detail ke email: {formData.email}
            </Text>

            <TouchableOpacity style={styles.resetButton} onPress={resetForm}>
              <Text style={styles.resetButtonText}>Daftar Lagi</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </ThemedView>
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pinkTitle: {
    color: '#FFFFFF', // White color
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: '#FF69B4', // Pink shadow for depth
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 6,
    letterSpacing: 2,
    fontStyle: 'italic',
  },
  stepContainer: {
    gap: 12,
    marginBottom: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  reactLogo: {
    height: 300,
    width: 400,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  memberSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 20,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 12,
  },
  memberSectionTitle: {
    color: '#db2777',
    fontSize: 20,
    fontWeight: 'bold',
  },
  memberBenefits: {
    marginBottom: 20,
    gap: 12,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  benefitText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  memberButtonContainer: {
    alignItems: 'center',
  },
  memberButton: {
    backgroundColor: '#db2777',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    gap: 8,
  },
  memberButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  form: {
    gap: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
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
  memberTypeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  memberTypeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  memberTypeButtonSelected: {
    backgroundColor: '#db2777',
    borderColor: '#db2777',
  },
  memberTypeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  memberTypeTextSelected: {
    color: 'white',
  },
  submitButton: {
    backgroundColor: '#db2777',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#db2777',
    marginBottom: 8,
    textAlign: 'center',
  },
  successText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 8,
  },
  successEmail: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  bold: {
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 8,
    paddingHorizontal: 24,
  },
  resetButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '500',
  },
  featureImageContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  featureImage: {
    width: '90%',
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
  },
});