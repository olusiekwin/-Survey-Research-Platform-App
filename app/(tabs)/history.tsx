import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { Clock, CheckCircle, AlertTriangle, Archive } from 'lucide-react-native';
import { useSurveys } from '@/hooks/survey-store';
import { useLanguage } from '@/hooks/language-store';
import SubmissionCard from '@/components/SubmissionCard';
import type { SurveyResponse } from '@/types/survey';

export default function HistoryScreen() {
  const { pendingSubmissions, deletePendingSubmission } = useSurveys();
  const { t } = useLanguage();

  const handleEdit = (submission: SurveyResponse) => {
    // In a real app, navigate to edit form
    console.log('Edit submission:', submission.id);
  };

  const handleDelete = (submission: SurveyResponse) => {
    Alert.alert(
      'Delete Submission',
      'Are you sure you want to delete this submission?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deletePendingSubmission(submission.id),
        },
      ]
    );
  };

  const renderSubmission = ({ item }: { item: SurveyResponse }) => (
    <SubmissionCard
      submission={item}
      onEdit={item.syncStatus === 'pending' ? () => handleEdit(item) : undefined}
      onDelete={item.syncStatus === 'pending' ? () => handleDelete(item) : undefined}
    />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{t('noSubmissions')}</Text>
    </View>
  );

  const pendingCount = pendingSubmissions.filter(s => s.syncStatus === 'pending').length;
  const syncedCount = pendingSubmissions.filter(s => s.syncStatus === 'synced').length;
  const errorCount = pendingSubmissions.filter(s => s.syncStatus === 'error').length;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: 'Submission History',
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#000',
          },
        }} 
      />

      <View style={styles.content}>
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Clock size={24} color="#f59e0b" />
            <Text style={styles.statNumber}>{pendingCount}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          
          <View style={styles.statCard}>
            <CheckCircle size={24} color="#10b981" />
            <Text style={styles.statNumber}>{syncedCount}</Text>
            <Text style={styles.statLabel}>Synced</Text>
          </View>
          
          <View style={styles.statCard}>
            <AlertTriangle size={24} color="#ef4444" />
            <Text style={styles.statNumber}>{errorCount}</Text>
            <Text style={styles.statLabel}>Failed</Text>
          </View>
        </View>

        {/* Submissions List */}
        <View style={styles.listSection}>
          <View style={styles.sectionHeader}>
            <Archive size={20} color="#374151" />
            <Text style={styles.sectionTitle}>All Submissions</Text>
          </View>
          
          <FlatList
            data={pendingSubmissions.sort((a, b) => 
              new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
            )}
            renderItem={renderSubmission}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderEmpty}
            showsVerticalScrollIndicator={false}
            testID="submissions-list"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  listSection: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginTop: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
});