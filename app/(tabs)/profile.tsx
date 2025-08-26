import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { 
  User, 
  Settings, 
  Globe, 
  Type, 
  Phone, 
  Mail, 
  LogOut, 
  ChevronRight,
  Shield,
  Bell,
  Moon,
  Smartphone
} from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';
import { useLanguage } from '@/hooks/language-store';
import { colors, typography, spacing, borderRadius, shadows, commonStyles, getResponsivePadding } from '@/constants/styles';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { t, currentLanguage, changeLanguage } = useLanguage();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');
  
  const responsivePadding = getResponsivePadding();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: logout 
        },
      ]
    );
  };

  const handleContactAdmin = () => {
    Alert.alert(
      'Contact Administrator',
      'Choose how you would like to contact support:',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log('Call admin') },
        { text: 'Email', onPress: () => console.log('Email admin') },
      ]
    );
  };

  const handleEmergency = () => {
    Alert.alert(
      'Emergency Alert',
      'This will send an emergency alert to your supervisor. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Send Alert', 
          style: 'destructive',
          onPress: () => {
            console.log('Emergency alert sent');
            Alert.alert('Alert Sent', 'Emergency alert has been sent to your supervisor.');
          }
        },
      ]
    );
  };

  const toggleLanguage = () => {
    changeLanguage(currentLanguage === 'en' ? 'sw' : 'en');
  };

  const cycleFontSize = () => {
    const sizes: Array<'small' | 'medium' | 'large'> = ['small', 'medium', 'large'];
    const currentIndex = sizes.indexOf(fontSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    setFontSize(sizes[nextIndex]);
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightElement,
    danger = false 
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
    danger?: boolean;
  }) => (
    <TouchableOpacity
      style={[styles.settingItem, danger && styles.settingItemDanger]}
      onPress={onPress}
      testID={`setting-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <View style={styles.settingIcon}>
        {icon}
      </View>
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, danger && styles.settingTitleDanger]}>
          {title}
        </Text>
        {subtitle && (
          <Text style={styles.settingSubtitle}>{subtitle}</Text>
        )}
      </View>
      <View style={styles.settingRight}>
        {rightElement || <ChevronRight size={20} color={colors.gray400} />}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={commonStyles.container}>
      <Stack.Screen
        options={{
          title: 'Profile & Settings',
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

      <ScrollView 
        style={{ flex: 1 }}
        contentContainerStyle={[styles.content, { paddingHorizontal: responsivePadding }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <User size={32} color={colors.white} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user?.name || 'Field Agent'}</Text>
            <Text style={styles.profileEmail}>{user?.email || 'agent@example.com'}</Text>
            <Text style={styles.profileRole}>{user?.role || 'Field Agent'}</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={handleContactAdmin}
              testID="contact-admin-button"
            >
              <Phone size={24} color={colors.black} />
              <Text style={styles.quickActionText}>Contact Admin</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.quickActionButton, styles.emergencyButton]}
              onPress={handleEmergency}
              testID="emergency-button"
            >
              <Shield size={24} color={colors.white} />
              <Text style={[styles.quickActionText, styles.emergencyText]}>Emergency</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Settings</Text>
          <View style={styles.settingsGroup}>
            <SettingItem
              icon={<Globe size={20} color={colors.gray600} />}
              title="Language"
              subtitle={currentLanguage === 'en' ? 'English' : 'Kiswahili'}
              onPress={toggleLanguage}
              rightElement={
                <View style={styles.languageBadge}>
                  <Text style={styles.languageBadgeText}>
                    {currentLanguage === 'en' ? 'EN' : 'SW'}
                  </Text>
                </View>
              }
            />
            
            <SettingItem
              icon={<Type size={20} color={colors.gray600} />}
              title="Font Size"
              subtitle={`${fontSize.charAt(0).toUpperCase() + fontSize.slice(1)} text`}
              onPress={cycleFontSize}
              rightElement={
                <View style={styles.fontSizeIndicator}>
                  <Text style={[
                    styles.fontSizeText,
                    fontSize === 'small' && { fontSize: 12 },
                    fontSize === 'medium' && { fontSize: 16 },
                    fontSize === 'large' && { fontSize: 20 },
                  ]}>
                    Aa
                  </Text>
                </View>
              }
            />
            
            <SettingItem
              icon={<Bell size={20} color={colors.gray600} />}
              title="Notifications"
              subtitle="Push notifications for new surveys"
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  trackColor={{ false: colors.gray300, true: colors.black }}
                  thumbColor={colors.white}
                />
              }
            />
            
            <SettingItem
              icon={<Moon size={20} color={colors.gray600} />}
              title="Dark Mode"
              subtitle="Coming soon"
              rightElement={
                <Switch
                  value={darkModeEnabled}
                  onValueChange={setDarkModeEnabled}
                  disabled={true}
                  trackColor={{ false: colors.gray300, true: colors.gray400 }}
                  thumbColor={colors.gray300}
                />
              }
            />
          </View>
        </View>

        {/* Account */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingsGroup}>
            <SettingItem
              icon={<Settings size={20} color={colors.gray600} />}
              title="Account Settings"
              subtitle="Manage your account preferences"
            />
            
            <SettingItem
              icon={<Smartphone size={20} color={colors.gray600} />}
              title="Device Info"
              subtitle="App version and device details"
            />
          </View>
        </View>

        {/* Sign Out */}
        <View style={styles.section}>
          <View style={styles.settingsGroup}>
            <SettingItem
              icon={<LogOut size={20} color={colors.error} />}
              title="Sign Out"
              subtitle="Sign out of your account"
              onPress={handleLogout}
              danger={true}
            />
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>SurveyPro v1.0.0</Text>
          <Text style={styles.appInfoText}>Kenya Field Survey System</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = {
  content: {
    paddingVertical: spacing.lg,
  },
  profileHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    ...shadows.md,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.full,
    backgroundColor: colors.black,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: spacing.lg,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    fontSize: typography.sm,
    color: colors.gray600,
    marginBottom: spacing.xs,
  },
  profileRole: {
    fontSize: typography.sm,
    color: colors.gray500,
    fontWeight: typography.medium,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  quickActions: {
    flexDirection: 'row' as const,
    gap: spacing.md,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center' as const,
    gap: spacing.sm,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  emergencyButton: {
    backgroundColor: colors.error,
    borderColor: colors.error,
  },
  quickActionText: {
    fontSize: typography.sm,
    fontWeight: typography.semibold,
    color: colors.black,
  },
  emergencyText: {
    color: colors.white,
  },
  settingsGroup: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    ...shadows.sm,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  settingItemDanger: {
    backgroundColor: '#FEF2F2',
  },
  settingIcon: {
    width: 40,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  settingContent: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  settingTitle: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.black,
    marginBottom: spacing.xs,
  },
  settingTitleDanger: {
    color: colors.error,
  },
  settingSubtitle: {
    fontSize: typography.sm,
    color: colors.gray500,
  },
  settingRight: {
    marginLeft: spacing.sm,
  },
  languageBadge: {
    backgroundColor: colors.gray100,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  languageBadgeText: {
    fontSize: typography.xs,
    fontWeight: typography.bold,
    color: colors.gray700,
  },
  fontSizeIndicator: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.gray100,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  fontSizeText: {
    fontWeight: typography.bold,
    color: colors.gray700,
  },
  appInfo: {
    alignItems: 'center' as const,
    paddingVertical: spacing.xl,
    gap: spacing.xs,
  },
  appInfoText: {
    fontSize: typography.xs,
    color: colors.gray400,
    textAlign: 'center' as const,
  },
};