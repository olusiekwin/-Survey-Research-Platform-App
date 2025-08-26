import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock, CheckCircle, AlertTriangle, Trash2, Edit, User, Phone, Calendar } from 'lucide-react-native';
import { useLanguage } from '@/hooks/language-store';
import type { SurveyResponse } from '@/types/survey';

interface SubmissionCardProps {
  submission: SurveyResponse;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function SubmissionCard({ submission, onEdit, onDelete }: SubmissionCardProps) {
  const { t } = useLanguage();

  const getStatusConfig = () => {
    switch (submission.syncStatus) {
      case 'pending':
        return {
          icon: <Clock size={16} color="#f59e0b" />,
          text: 'Pending',
          bgColor: '#fef3c7',
          textColor: '#d97706'
        };
      case 'synced':
        return {
          icon: <CheckCircle size={16} color="#10b981" />,
          text: 'Synced',
          bgColor: '#d1fae5',
          textColor: '#059669'
        };
      case 'error':
        return {
          icon: <AlertTriangle size={16} color="#ef4444" />,
          text: 'Failed',
          bgColor: '#fee2e2',
          textColor: '#dc2626'
        };
      default:
        return {
          icon: null,
          text: '',
          bgColor: '#f3f4f6',
          textColor: '#6b7280'
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <User size={20} color="#6b7280" />
            </View>
            <Text style={styles.name}>{submission.respondent.name}</Text>
          </View>
          
          <View style={[
            styles.statusBadge,
            { backgroundColor: statusConfig.bgColor }
          ]}>
            {statusConfig.icon}
            <Text style={[
              styles.statusText,
              { color: statusConfig.textColor }
            ]}>
              {statusConfig.text}
            </Text>
          </View>
        </View>
        
        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Age & Gender:</Text>
            <Text style={styles.detailValue}>
              {submission.respondent.age} years, {submission.respondent.sex}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Phone size={14} color="#9ca3af" />
            <Text style={styles.detailValue}>
              {submission.respondent.phoneNumber}
            </Text>
          </View>
        </View>
        
        <View style={styles.footer}>
          <View style={styles.dateInfo}>
            <Calendar size={14} color="#9ca3af" />
            <Text style={styles.date}>
              {new Date(submission.submittedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </Text>
          </View>
          
          {submission.syncStatus === 'pending' && (onEdit || onDelete) && (
            <View style={styles.actions}>
              {onEdit && (
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={onEdit}
                  testID={`edit-${submission.id}`}
                >
                  <Edit size={16} color="#374151" />
                </TouchableOpacity>
              )}
              {onDelete && (
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={onDelete}
                  testID={`delete-${submission.id}`}
                >
                  <Trash2 size={16} color="#ef4444" />
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  details: {
    marginBottom: 16,
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
    minWidth: 100,
  },
  detailValue: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  date: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
});