import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronRight, MapPin, FileText, Calendar } from 'lucide-react-native';
import type { Survey } from '@/types/survey';

interface SurveyCardProps {
  survey: Survey;
  onPress: () => void;
}

export default function SurveyCard({ survey, onPress }: SurveyCardProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      testID={`survey-card-${survey.id}`}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleSection}>
            <View style={styles.iconContainer}>
              <FileText size={20} color="#000" />
            </View>
            <Text style={styles.title} numberOfLines={2}>
              {survey.title}
            </Text>
          </View>
          <ChevronRight size={20} color="#9ca3af" />
        </View>
        
        <Text style={styles.description} numberOfLines={2}>
          {survey.description}
        </Text>
        
        <View style={styles.location}>
          <MapPin size={14} color="#6b7280" />
          <Text style={styles.locationText}>
            {survey.county} • {survey.subCounty} • {survey.ward} • {survey.village}
          </Text>
        </View>
        
        <View style={styles.footer}>
          <View style={styles.questionsInfo}>
            <Text style={styles.questionsCount}>
              {survey.questions.length} questions
            </Text>
          </View>
          
          <View style={styles.dateInfo}>
            <Calendar size={12} color="#9ca3af" />
            <Text style={styles.date}>
              {new Date(survey.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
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
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
    lineHeight: 22,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
    lineHeight: 20,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  locationText: {
    fontSize: 12,
    color: '#6b7280',
    flex: 1,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionsInfo: {
    backgroundColor: '#000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  questionsCount: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  dateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  date: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
  },
});