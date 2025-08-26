import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock, Globe, AlertCircle, Eye, EyeOff, Shield, Smartphone } from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';
import { useLanguage } from '@/hooks/language-store';
import { colors, typography, spacing, borderRadius, shadows, commonStyles, getResponsivePadding, getResponsiveFontSize } from '@/constants/styles';

const { width: screenWidth } = Dimensions.get('window');

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const { login, isLoggingIn, loginError } = useAuth();
  const { t, currentLanguage, changeLanguage } = useLanguage();
  
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    login({ email: email.trim(), password });
  };
  
  const handleForgotPassword = () => {
    Alert.alert(
      'Forgot Password',
      'Please contact your administrator to reset your password.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Contact Admin', onPress: () => console.log('Contact admin requested') },
      ]
    );
  };

  const toggleLanguage = () => {
    changeLanguage(currentLanguage === 'en' ? 'sw' : 'en');
  };
  
  const responsivePadding = getResponsivePadding();
  const titleFontSize = getResponsiveFontSize(typography['3xl']);
  const subtitleFontSize = getResponsiveFontSize(typography.lg);

  return (
    <SafeAreaView style={[commonStyles.container, { backgroundColor: colors.white }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: responsivePadding }
          ]}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View 
            style={{
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim }
              ],
            }}
          >
            {/* Logo Section */}
            <View style={styles.logoSection}>
              <View style={styles.logoContainer}>
                <Shield size={48} color={colors.black} strokeWidth={1.5} />
              </View>
              <Text style={[styles.appName, { fontSize: titleFontSize }]}>SurveyPro</Text>
              <Text style={[styles.tagline, { fontSize: subtitleFontSize }]}>Field Agent Portal</Text>
            </View>

            {/* Language Toggle */}
            <TouchableOpacity
              style={styles.languageToggle}
              onPress={toggleLanguage}
              testID="language-toggle"
            >
              <Globe size={16} color={colors.gray500} />
              <Text style={styles.languageText}>
                {currentLanguage === 'en' ? 'Kiswahili' : 'English'}
              </Text>
            </TouchableOpacity>

            {/* Welcome Section */}
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeTitle}>Welcome Back</Text>
              <Text style={styles.welcomeSubtitle}>Sign in to access your assigned surveys</Text>
            </View>

            {/* Form Section */}
            <View style={styles.formSection}>
              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email Address</Text>
                <View style={[
                  styles.inputContainer,
                  emailFocused && styles.inputContainerFocused,
                  loginError && styles.inputContainerError,
                ]}>
                  <Mail size={20} color={emailFocused ? colors.black : colors.gray400} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter your email"
                    placeholderTextColor={colors.gray400}
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    testID="email-input"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={[
                  styles.inputContainer,
                  passwordFocused && styles.inputContainerFocused,
                  loginError && styles.inputContainerError,
                ]}>
                  <Lock size={20} color={passwordFocused ? colors.black : colors.gray400} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter your password"
                    placeholderTextColor={colors.gray400}
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    secureTextEntry={!showPassword}
                    testID="password-input"
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                    testID="toggle-password"
                  >
                    {showPassword ? (
                      <EyeOff size={20} color={colors.gray400} />
                    ) : (
                      <Eye size={20} color={colors.gray400} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Error Message */}
              {loginError && (
                <Animated.View style={styles.errorContainer}>
                  <AlertCircle size={16} color={colors.error} />
                  <Text style={styles.errorText}>{loginError}</Text>
                </Animated.View>
              )}

              {/* Login Button */}
              <TouchableOpacity
                style={[
                  commonStyles.button,
                  styles.loginButton,
                  (isLoggingIn || !email.trim() || !password.trim()) && styles.loginButtonDisabled,
                ]}
                onPress={handleLogin}
                disabled={isLoggingIn || !email.trim() || !password.trim()}
                testID="login-button"
              >
                {isLoggingIn ? (
                  <ActivityIndicator color={colors.white} size="small" />
                ) : (
                  <Text style={commonStyles.buttonText}>Sign In</Text>
                )}
              </TouchableOpacity>

              {/* Forgot Password */}
              <TouchableOpacity
                style={styles.forgotButton}
                onPress={handleForgotPassword}
                testID="forgot-password-button"
              >
                <Text style={styles.forgotButtonText}>Forgot your password?</Text>
              </TouchableOpacity>
            </View>

            {/* Demo Credentials */}
            <View style={styles.demoSection}>
              <View style={styles.demoCard}>
                <Smartphone size={16} color={colors.gray500} />
                <Text style={styles.demoTitle}>Demo Credentials</Text>
              </View>
              <Text style={styles.demoText}>Email: agent@example.com</Text>
              <Text style={styles.demoText}>Password: password</Text>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Secure • Reliable • Offline-Ready</Text>
              <Text style={styles.versionText}>Kenya Field Survey System v1.0.0</Text>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = {
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center' as const,
    minHeight: screenWidth > 600 ? '100%' : undefined,
    paddingVertical: spacing['3xl'],
  },
  logoSection: {
    alignItems: 'center' as const,
    marginBottom: spacing['3xl'],
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius['2xl'],
    backgroundColor: colors.gray100,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  appName: {
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.xs,
    letterSpacing: -0.5,
  },
  tagline: {
    color: colors.gray500,
    fontWeight: typography.medium,
  },
  languageToggle: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    alignSelf: 'center' as const,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: borderRadius.full,
    marginBottom: spacing['2xl'],
    ...shadows.sm,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  languageText: {
    fontSize: typography.sm,
    color: colors.gray600,
    fontWeight: typography.medium,
  },
  welcomeSection: {
    alignItems: 'center' as const,
    marginBottom: spacing['3xl'],
  },
  welcomeTitle: {
    fontSize: typography['2xl'],
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  welcomeSubtitle: {
    fontSize: typography.base,
    color: colors.gray600,
    textAlign: 'center' as const,
    lineHeight: 24,
  },
  formSection: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing['2xl'],
    marginBottom: spacing['2xl'],
    ...shadows.lg,
    borderWidth: 1,
    borderColor: colors.gray100,
  },
  inputGroup: {
    marginBottom: spacing.xl,
  },
  inputLabel: {
    fontSize: typography.sm,
    fontWeight: typography.semibold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: colors.gray50,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.gray300,
    gap: spacing.sm,
  },
  inputContainerFocused: {
    borderColor: colors.black,
    borderWidth: 2,
    backgroundColor: colors.white,
    ...shadows.sm,
  },
  inputContainerError: {
    borderColor: colors.error,
    borderWidth: 2,
    backgroundColor: colors.white,
  },
  textInput: {
    flex: 1,
    fontSize: typography.base,
    color: colors.black,
    paddingVertical: spacing.md,
  },
  eyeButton: {
    padding: spacing.xs,
  },
  errorContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: '#FEF2F2',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: '#FECACA',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  errorText: {
    color: colors.error,
    fontSize: typography.sm,
    fontWeight: typography.medium,
    flex: 1,
  },
  loginButton: {
    marginBottom: spacing.lg,
    ...shadows.lg,
  },
  loginButtonDisabled: {
    backgroundColor: colors.gray400,
    ...shadows.sm,
  },
  forgotButton: {
    alignItems: 'center' as const,
    paddingVertical: spacing.sm,
  },
  forgotButtonText: {
    color: colors.gray600,
    fontSize: typography.sm,
    fontWeight: typography.medium,
  },
  demoSection: {
    backgroundColor: colors.gray50,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  demoCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  demoTitle: {
    fontSize: typography.sm,
    fontWeight: typography.semibold,
    color: colors.gray700,
  },
  demoText: {
    fontSize: typography.sm,
    color: colors.gray600,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    marginBottom: spacing.xs,
  },
  footer: {
    alignItems: 'center' as const,
    gap: spacing.sm,
  },
  footerText: {
    color: colors.gray400,
    fontSize: typography.xs,
    fontWeight: typography.medium,
    textAlign: 'center' as const,
  },
  versionText: {
    fontSize: typography.xs,
    color: colors.gray300,
    textAlign: 'center' as const,
  },
};