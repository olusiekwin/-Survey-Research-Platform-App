import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Animated,
  Vibration,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { 
  Shield, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock,
  AlertTriangle,
  CheckCircle,
  X
} from 'lucide-react-native';
// import { useAuth } from '@/hooks/auth-store'; // Not used currently
import { colors, typography, spacing, borderRadius, shadows, commonStyles, getResponsivePadding } from '@/constants/styles';

export default function EmergencyScreen() {
  // const { user } = useAuth(); // Not used currently
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [emergencyType, setEmergencyType] = useState<'medical' | 'security' | 'technical' | null>(null);
  
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const responsivePadding = getResponsivePadding();

  useEffect(() => {
    if (isEmergencyActive) {
      // Start pulsing animation
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      );
      pulseAnimation.start();

      return () => {
        pulseAnimation.stop();
      };
    }
  }, [isEmergencyActive, pulseAnim]);

  const startEmergencyCountdown = (type: 'medical' | 'security' | 'technical') => {
    setEmergencyType(type);
    setCountdown(5);
    
    // Vibrate to get attention
    if (Platform.OS !== 'web') {
      Vibration.vibrate([0, 500, 200, 500]);
    }
    
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          sendEmergencyAlert(type);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelEmergency = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setCountdown(0);
    setEmergencyType(null);
    setIsEmergencyActive(false);
    
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const sendEmergencyAlert = (type: 'medical' | 'security' | 'technical') => {
    setIsEmergencyActive(true);
    
    // Simulate sending emergency alert
    console.log(`Emergency alert sent: ${type}`);
    
    // Show success feedback
    Alert.alert(
      'Emergency Alert Sent',
      `Your ${type} emergency alert has been sent to your supervisor and emergency contacts.`,
      [
        {
          text: 'OK',
          onPress: () => {
            setIsEmergencyActive(false);
            setCountdown(0);
            setEmergencyType(null);
          }
        }
      ]
    );
    
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  };

  const handleQuickCall = () => {
    Alert.alert(
      'Emergency Call',
      'Call emergency services or your supervisor?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Emergency Services', onPress: () => console.log('Calling emergency services') },
        { text: 'Supervisor', onPress: () => console.log('Calling supervisor') },
      ]
    );
  };

  const EmergencyButton = ({ 
    type, 
    title, 
    subtitle, 
    icon, 
    color 
  }: {
    type: 'medical' | 'security' | 'technical';
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    color: string;
  }) => (
    <TouchableOpacity
      style={[styles.emergencyButton, { borderColor: color }]}
      onPress={() => {
        Alert.alert(
          `${title} Emergency`,
          `Send a ${title.toLowerCase()} emergency alert? This will notify your supervisor immediately.`,
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: 'Send Alert', 
              style: 'destructive',
              onPress: () => startEmergencyCountdown(type)
            },
          ]
        );
      }}
      testID={`emergency-${type}-button`}
    >
      <View style={[styles.emergencyIcon, { backgroundColor: color }]}>
        {icon}
      </View>
      <View style={styles.emergencyContent}>
        <Text style={styles.emergencyTitle}>{title}</Text>
        <Text style={styles.emergencySubtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[commonStyles.container, { backgroundColor: colors.white }]}>
      <Stack.Screen
        options={{
          title: 'Emergency',
          headerStyle: {
            backgroundColor: colors.white,
          },
          headerTitleStyle: {
            fontSize: typography.lg,
            fontWeight: typography.bold,
            color: colors.black,
          },
        }}
      />

      <View style={[styles.content, { paddingHorizontal: responsivePadding }]}>
        {/* Emergency Status */}
        {countdown > 0 && (
          <Animated.View style={[styles.countdownContainer, { transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.countdownContent}>
              <AlertTriangle size={32} color={colors.error} />
              <Text style={styles.countdownTitle}>Emergency Alert in</Text>
              <Text style={styles.countdownNumber}>{countdown}</Text>
              <Text style={styles.countdownSubtitle}>
                {emergencyType && `${emergencyType.charAt(0).toUpperCase() + emergencyType.slice(1)} emergency`}
              </Text>
              
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={cancelEmergency}
                testID="cancel-emergency-button"
              >
                <X size={20} color={colors.white} />
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        )}

        {isEmergencyActive && (
          <Animated.View style={[styles.activeEmergencyContainer, { transform: [{ scale: pulseAnim }] }]}>
            <CheckCircle size={48} color={colors.success} />
            <Text style={styles.activeEmergencyTitle}>Emergency Alert Active</Text>
            <Text style={styles.activeEmergencySubtitle}>
              Your emergency alert has been sent. Help is on the way.
            </Text>
          </Animated.View>
        )}

        {/* Quick Call Button */}
        {!countdown && !isEmergencyActive && (
          <>
            <View style={styles.quickCallSection}>
              <TouchableOpacity
                style={styles.quickCallButton}
                onPress={handleQuickCall}
                testID="quick-call-button"
              >
                <Phone size={32} color={colors.white} />
                <Text style={styles.quickCallText}>Emergency Call</Text>
                <Text style={styles.quickCallSubtext}>Tap to call for immediate help</Text>
              </TouchableOpacity>
            </View>

            {/* Emergency Types */}
            <View style={styles.emergencyTypesSection}>
              <Text style={styles.sectionTitle}>Send Emergency Alert</Text>
              <Text style={styles.sectionSubtitle}>
                Choose the type of emergency to send an alert to your supervisor
              </Text>

              <View style={styles.emergencyTypes}>
                <EmergencyButton
                  type="medical"
                  title="Medical Emergency"
                  subtitle="Health or injury related"
                  icon={<Shield size={24} color={colors.white} />}
                  color={colors.error}
                />

                <EmergencyButton
                  type="security"
                  title="Security Emergency"
                  subtitle="Safety or security threat"
                  icon={<AlertTriangle size={24} color={colors.white} />}
                  color="#FF6B35"
                />

                <EmergencyButton
                  type="technical"
                  title="Technical Emergency"
                  subtitle="Equipment or system failure"
                  icon={<MessageSquare size={24} color={colors.white} />}
                  color={colors.warning}
                />
              </View>
            </View>

            {/* Emergency Info */}
            <View style={styles.emergencyInfo}>
              <View style={styles.infoCard}>
                <MapPin size={20} color={colors.gray600} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoTitle}>Location Sharing</Text>
                  <Text style={styles.infoText}>Your location will be shared with emergency contacts</Text>
                </View>
              </View>

              <View style={styles.infoCard}>
                <Clock size={20} color={colors.gray600} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoTitle}>Response Time</Text>
                  <Text style={styles.infoText}>Emergency contacts will be notified immediately</Text>
                </View>
              </View>
            </View>

            {/* Emergency Contacts */}
            <View style={styles.contactsSection}>
              <Text style={styles.contactsTitle}>Emergency Contacts</Text>
              <View style={styles.contactsList}>
                <View style={styles.contactItem}>
                  <Text style={styles.contactName}>Field Supervisor</Text>
                  <Text style={styles.contactNumber}>+254 700 123 456</Text>
                </View>
                <View style={styles.contactItem}>
                  <Text style={styles.contactName}>Emergency Services</Text>
                  <Text style={styles.contactNumber}>999</Text>
                </View>
              </View>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = {
  content: {
    flex: 1,
    paddingVertical: spacing.lg,
  },
  countdownContainer: {
    backgroundColor: colors.error,
    borderRadius: borderRadius.xl,
    padding: spacing['3xl'],
    marginBottom: spacing.xl,
    alignItems: 'center' as const,
    ...shadows.xl,
  },
  countdownContent: {
    alignItems: 'center' as const,
    gap: spacing.md,
  },
  countdownTitle: {
    fontSize: typography.lg,
    fontWeight: typography.semibold,
    color: colors.white,
    textAlign: 'center' as const,
  },
  countdownNumber: {
    fontSize: 64,
    fontWeight: typography.bold,
    color: colors.white,
  },
  countdownSubtitle: {
    fontSize: typography.base,
    color: colors.white,
    textAlign: 'center' as const,
    opacity: 0.9,
  },
  cancelButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  cancelButtonText: {
    color: colors.white,
    fontSize: typography.base,
    fontWeight: typography.semibold,
  },
  activeEmergencyContainer: {
    backgroundColor: colors.success,
    borderRadius: borderRadius.xl,
    padding: spacing['3xl'],
    alignItems: 'center' as const,
    marginBottom: spacing.xl,
    ...shadows.xl,
  },
  activeEmergencyTitle: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.white,
    marginTop: spacing.md,
    textAlign: 'center' as const,
  },
  activeEmergencySubtitle: {
    fontSize: typography.base,
    color: colors.white,
    textAlign: 'center' as const,
    marginTop: spacing.sm,
    opacity: 0.9,
  },
  quickCallSection: {
    marginBottom: spacing['3xl'],
  },
  quickCallButton: {
    backgroundColor: colors.error,
    borderRadius: borderRadius.xl,
    padding: spacing['3xl'],
    alignItems: 'center' as const,
    ...shadows.lg,
  },
  quickCallText: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.white,
    marginTop: spacing.md,
  },
  quickCallSubtext: {
    fontSize: typography.sm,
    color: colors.white,
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  emergencyTypesSection: {
    marginBottom: spacing['3xl'],
  },
  sectionTitle: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  sectionSubtitle: {
    fontSize: typography.sm,
    color: colors.gray600,
    marginBottom: spacing.xl,
    lineHeight: 20,
  },
  emergencyTypes: {
    gap: spacing.lg,
  },
  emergencyButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 2,
    ...shadows.sm,
  },
  emergencyIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: spacing.lg,
  },
  emergencyContent: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  emergencySubtitle: {
    fontSize: typography.sm,
    color: colors.gray600,
  },
  emergencyInfo: {
    backgroundColor: colors.gray50,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  infoCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: typography.sm,
    fontWeight: typography.semibold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  infoText: {
    fontSize: typography.sm,
    color: colors.gray600,
  },
  contactsSection: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  contactsTitle: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  contactsList: {
    gap: spacing.md,
  },
  contactItem: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingVertical: spacing.sm,
  },
  contactName: {
    fontSize: typography.sm,
    color: colors.gray700,
  },
  contactNumber: {
    fontSize: typography.sm,
    fontWeight: typography.semibold,
    color: colors.black,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
};