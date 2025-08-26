import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Wifi, WifiOff, RotateCcw, LogOut, FileText, Clock, CheckCircle, Shield, AlertTriangle } from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';
import { useSurveys } from '@/hooks/survey-store';
import { useLanguage } from '@/hooks/language-store';
import SurveyCard from '@/components/SurveyCard';
import type { Survey } from '@/types/survey';
import { colors, typography, spacing, borderRadius, shadows, commonStyles } from '@/constants/styles';

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const {
    surveys,
    isLoadingSurveys,
    refetchSurveys,
    syncPending,
    isSyncing,
    isOnline,
    pendingSubmissions,
  } = useSurveys();
  const { t } = useLanguage();

  const handleSurveyPress = (survey: Survey) => {
    router.push({
      pathname: '/survey-form',
      params: { surveyId: survey.id },
    });
  };

  const handleSync = () => {
    syncPending();
  };
  
  const handleEmergency = () => {
    router.push('/emergency');
  };

  const pendingCount = pendingSubmissions.filter(s => s.syncStatus === 'pending').length;

  const renderSurvey = ({ item }: { item: Survey }) => (
    <SurveyCard
      survey={item}
      onPress={() => handleSurveyPress(item)}
    />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{t('noSurveys')}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Dashboard',
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#000',
          },
          headerRight: () => (
            <View style={styles.headerActions}>
              <View style={styles.connectionIndicator}>
                {isOnline ? (
                  <Wifi size={18} color="#10b981" />
                ) : (
                  <WifiOff size={18} color="#ef4444" />
                )}
              </View>
              
              {pendingCount > 0 && (
                <TouchableOpacity
                  style={styles.syncButton}
                  onPress={handleSync}
                  disabled={isSyncing}
                  testID="sync-button"
                >
                  <RotateCcw size={18} color="#000" />
                  <View style={styles.syncBadge}>
                    <Text style={styles.syncBadgeText}>{pendingCount}</Text>
                  </View>
                </TouchableOpacity>
              )}
              
              <TouchableOpacity
                style={styles.logoutButton}
                onPress={logout}
                testID="logout-button"
              >
                <LogOut size={18} color="#000" />
              </TouchableOpacity>
            </View>
          ),
        }}
      />

      <View style={styles.content}>
        {/* Emergency Button */}
        <TouchableOpacity
          style={styles.emergencyButton}
          onPress={handleEmergency}
          testID="emergency-button"
        >
          <Shield size={24} color={colors.white} />
          <Text style={styles.emergencyButtonText}>Emergency</Text>
          <AlertTriangle size={16} color={colors.white} />
        </TouchableOpacity>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <FileText size={24} color={colors.black} />
            <Text style={styles.statNumber}>{surveys.length}</Text>
            <Text style={styles.statLabel}>Surveys</Text>
          </View>
          
          <View style={styles.statCard}>
            <Clock size={24} color={colors.warning} />
            <Text style={styles.statNumber}>{pendingCount}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          
          <View style={styles.statCard}>
            <CheckCircle size={24} color={colors.success} />
            <Text style={styles.statNumber}>
              {pendingSubmissions.filter(s => s.syncStatus === 'synced').length}
            </Text>
            <Text style={styles.statLabel}>Synced</Text>
          </View>
        </View>

        {/* Welcome Section */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>Welcome back, {user?.name || 'Field Agent'}!</Text>
          <View style={styles.statusContainer}>
            <View style={[styles.statusIndicator, { backgroundColor: isOnline ? colors.success : colors.error }]} />
            <Text style={styles.statusText}>
              {isOnline ? 'Online' : 'Offline'}
            </Text>
          </View>
        </View>

        {/* Surveys List */}
        <View style={styles.surveysSection}>
          <Text style={styles.sectionTitle}>Assigned Surveys</Text>
          
          <FlatList
            data={surveys}
            renderItem={renderSurvey}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={isLoadingSurveys}
                onRefresh={refetchSurveys}
                tintColor="#000"
                title={t('pullToRefresh')}
              />
            }
            ListEmptyComponent={renderEmpty}
            showsVerticalScrollIndicator={false}
            testID="surveys-list"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: colors.gray50,
  },
  headerActions: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: spacing.lg,
  },
  connectionIndicator: {
    padding: spacing.xs,
  },
  syncButton: {
    position: 'relative' as const,
    padding: spacing.xs,
  },
  syncBadge: {
    position: 'absolute' as const,
    top: -6,
    right: -6,
    backgroundColor: colors.error,
    borderRadius: borderRadius.full,
    minWidth: 20,
    height: 20,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  syncBadgeText: {
    color: colors.white,
    fontSize: typography.xs,
    fontWeight: typography.bold,
  },
  logoutButton: {
    padding: spacing.xs,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  emergencyButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: colors.error,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.sm,
    ...shadows.md,
  },
  emergencyButtonText: {
    color: colors.white,
    fontSize: typography.base,
    fontWeight: typography.semibold,
  },
  statsContainer: {
    flexDirection: 'row' as const,
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center' as const,
    ...shadows.md,
    gap: spacing.sm,
  },
  statNumber: {
    fontSize: typography['2xl'],
    fontWeight: typography.bold,
    color: colors.black,
  },
  statLabel: {
    fontSize: typography.xs,
    color: colors.gray600,
    fontWeight: typography.medium,
  },
  welcomeCard: {
    backgroundColor: colors.white,
    padding: spacing.xl,
    borderRadius: borderRadius.xl,
    marginBottom: spacing['2xl'],
    ...shadows.lg,
  },
  welcomeText: {
    fontSize: typography.xl,
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  statusContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: spacing.sm,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
  },
  statusText: {
    fontSize: typography.sm,
    fontWeight: typography.medium,
    color: colors.gray600,
  },

  surveysSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: typography.lg,
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.lg,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingVertical: spacing['6xl'],
  },
  emptyText: {
    fontSize: typography.base,
    color: colors.gray600,
    textAlign: 'center' as const,
  },
};