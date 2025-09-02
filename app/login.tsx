import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ActivityIndicator,
  Pressable,
  Dimensions,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { Eye, EyeOff, Phone, Lock, ChevronDown } from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';

const { width } = Dimensions.get('window');

// PakEats brand colors
const BrandColors = {
  primaryGreen: '#28a745',
  primaryOrange: '#fd7e14',
  background: '#f8f9fa',
  textPrimary: '#212529',
  textSecondary: '#6c757d',
  error: '#dc3545',
  white: '#ffffff',
  disabledBg: 'rgba(108, 117, 125, 0.4)',
};

export default function LoginScreen() {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginType, setLoginType] = useState<'email' | 'phone'>('email');
  const { login, loginWithPhone, loginWithGoogle } = useAuth();
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    // Entry animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);
  
  const validatePhoneNumber = (number: string) => {
    // Pakistani phone number validation (10 digits after country code)
    const cleanNumber = number.replace(/[^0-9]/g, '');
    return cleanNumber.length === 10 && cleanNumber.startsWith('3');
  };
  
  const formatPhoneNumber = (text: string) => {
    // Remove all non-numeric characters
    const cleaned = text.replace(/[^0-9]/g, '');
    
    // Format as XXX XXXXXXX
    if (cleaned.length <= 3) {
      return cleaned;
    } else if (cleaned.length <= 10) {
      return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    }
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 10)}`;
  };

  const handleLogin = async () => {
    if (!emailOrPhone || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    if (password.length < 6) {
      Alert.alert('Invalid Password', 'Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    
    // Animate button press
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    try {
      // Try email login first
      const result = await login({ email: emailOrPhone, password });
      
      if (result.success) {
        // Navigate based on user role
        navigateBasedOnRole();
      } else {
        Alert.alert('Login Failed', result.error || 'Invalid credentials. Please try again.');
      }
    } catch (error) {
      Alert.alert('Login Failed', 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const navigateBasedOnRole = () => {
    // Navigation will be handled by the root layout based on user role
    // Just trigger a navigation to let the auth system handle it
    router.replace('/splash');
  };
  
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await loginWithGoogle();
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Login Failed', 'Google sign-in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = emailOrPhone.length > 0 && password.length >= 6;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View 
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.logo}>Welcome to PakEats</Text>
            <Text style={styles.subtitle}>Sign in to order your favorite food</Text>
          </Animated.View>

          <Animated.View 
            style={[
              styles.form,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Email Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Phone size={20} color={BrandColors.textSecondary} style={styles.inputIcon} />
                
                <TextInput
                  style={styles.input}
                  placeholder="Email address"
                  value={emailOrPhone}
                  onChangeText={setEmailOrPhone}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor={BrandColors.textSecondary}
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Lock size={20} color={BrandColors.textSecondary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholderTextColor={BrandColors.textSecondary}
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  {showPassword ? (
                    <EyeOff size={20} color={BrandColors.textSecondary} />
                  ) : (
                    <Eye size={20} color={BrandColors.textSecondary} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Sign In Button */}
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <Pressable
                style={[
                  styles.loginButton,
                  (!isFormValid || isLoading) && styles.disabledButton,
                ]}
                onPress={handleLogin}
                disabled={!isFormValid || isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color={BrandColors.white} />
                ) : (
                  <Text style={styles.loginButtonText}>Sign In</Text>
                )}
              </Pressable>
            </Animated.View>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Google Sign In */}
            <TouchableOpacity 
              style={styles.googleButton}
              onPress={handleGoogleLogin}
              disabled={isLoading}
            >
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.googleButtonText}>Sign in with Google</Text>
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>{"Don't have an account? "}</Text>
              <TouchableOpacity onPress={() => router.push('/signup')}>
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
            
            {/* Demo Credentials Info */}
            <View style={styles.demoInfo}>
              <Text style={styles.demoInfoTitle}>🎯 Demo Credentials for Testing:</Text>
              
              <View style={styles.demoSection}>
                <Text style={styles.demoRoleTitle}>👤 Customer:</Text>
                <Text style={styles.demoInfoText}>Email: customer@pakeats.com</Text>
                <Text style={styles.demoInfoText}>Phone: +92 300 1234567</Text>
                <Text style={styles.demoInfoText}>Password: demo123</Text>
              </View>
              
              <View style={styles.demoSection}>
                <Text style={styles.demoRoleTitle}>🏍️ Rider:</Text>
                <Text style={styles.demoInfoText}>Email: rider@pakeats.com</Text>
                <Text style={styles.demoInfoText}>Phone: +92 301 2345678</Text>
                <Text style={styles.demoInfoText}>Password: demo123</Text>
              </View>
              
              <View style={styles.demoSection}>
                <Text style={styles.demoRoleTitle}>🏪 Restaurant:</Text>
                <Text style={styles.demoInfoText}>Email: restaurant@pakeats.com</Text>
                <Text style={styles.demoInfoText}>Phone: +92 302 3456789</Text>
                <Text style={styles.demoInfoText}>Password: demo123</Text>
              </View>
              
              <View style={styles.demoSection}>
                <Text style={styles.demoRoleTitle}>⚙️ Admin:</Text>
                <Text style={styles.demoInfoText}>Email: admin@pakeats.com</Text>
                <Text style={styles.demoInfoText}>Phone: +92 303 4567890</Text>
                <Text style={styles.demoInfoText}>Password: demo123</Text>
              </View>
              
              <Text style={styles.demoNote}>💡 Use any of these credentials to test different user roles</Text>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
    marginTop: 40,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: BrandColors.textPrimary,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 14,
    color: BrandColors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  form: {
    width: '100%',
  },
  inputWrapper: {
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 16,
    height: 56,
  },
  inputIcon: {
    marginRight: 12,
  },
  countryCodeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
    gap: 4,
  },
  countryCodeText: {
    fontSize: 16,
    color: BrandColors.textPrimary,
    fontWeight: '500',
  },
  dividerVertical: {
    width: 1,
    height: 24,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: BrandColors.textPrimary,
  },
  eyeButton: {
    padding: 4,
  },
  loginButton: {
    backgroundColor: BrandColors.primaryOrange,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
    elevation: 3,
    shadowColor: BrandColors.primaryOrange,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  disabledButton: {
    backgroundColor: BrandColors.disabledBg,
    shadowOpacity: 0,
    elevation: 0,
  },
  loginButtonText: {
    color: BrandColors.white,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 12,
    color: BrandColors.textSecondary,
    fontWeight: '500',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BrandColors.white,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 32,
    gap: 12,
  },
  googleIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4285F4',
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: BrandColors.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  footerText: {
    fontSize: 14,
    color: BrandColors.textSecondary,
  },
  signupLink: {
    fontSize: 14,
    color: BrandColors.primaryGreen,
    fontWeight: '600',
  },
  demoInfo: {
    backgroundColor: BrandColors.primaryOrange + '15',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BrandColors.primaryOrange + '30',
  },
  demoInfoTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: BrandColors.textPrimary,
    marginBottom: 6,
  },
  demoInfoText: {
    fontSize: 12,
    color: BrandColors.textSecondary,
    lineHeight: 18,
  },
  demoSection: {
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: BrandColors.primaryOrange + '20',
  },
  demoRoleTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: BrandColors.textPrimary,
    marginBottom: 4,
  },
  demoNote: {
    fontSize: 11,
    color: BrandColors.primaryOrange,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
});