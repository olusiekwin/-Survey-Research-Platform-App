import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, router } from 'expo-router';
import { useSurveys } from '@/hooks/survey-store';
import { useLanguage } from '@/hooks/language-store';
import FormField from '@/components/FormField';
import type { Survey, Respondent, SurveyResponse } from '@/types/survey';

export default function SurveyFormScreen() {
  const { surveyId } = useLocalSearchParams<{ surveyId: string }>();
  const { surveys, submitSurvey, isSubmitting, checkDuplicatePhone } = useSurveys();
  const { t } = useLanguage();

  const [survey, setSurvey] = useState<Survey | null>(null);
  const [respondent, setRespondent] = useState<Partial<Respondent>>({
    name: '',
    age: undefined,
    sex: undefined,
    phoneNumber: '',
    consent: undefined,
  });
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const foundSurvey = surveys.find(s => s.id === surveyId);
    if (foundSurvey) {
      setSurvey(foundSurvey);
    }
  }, [surveyId, surveys]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate respondent details
    if (!respondent.name?.trim()) {
      newErrors.name = t('fieldRequired');
    }

    if (!respondent.age || respondent.age < 1 || respondent.age > 120) {
      newErrors.age = t('fieldRequired');
    }

    if (!respondent.sex) {
      newErrors.sex = t('fieldRequired');
    }

    if (!respondent.phoneNumber?.trim()) {
      newErrors.phoneNumber = t('fieldRequired');
    } else if (!/^\+?[\d\s-()]+$/.test(respondent.phoneNumber)) {
      newErrors.phoneNumber = t('invalidPhone');
    } else if (checkDuplicatePhone(respondent.phoneNumber)) {
      newErrors.phoneNumber = t('duplicatePhone');
    }

    if (respondent.consent === undefined) {
      newErrors.consent = t('fieldRequired');
    }

    // Validate survey questions
    survey?.questions.forEach(question => {
      if (question.required && !answers[question.id]) {
        newErrors[question.id] = t('fieldRequired');
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!survey || !validateForm()) {
      return;
    }

    if (!respondent.consent) {
      Alert.alert('Error', 'Consent is required to proceed');
      return;
    }

    const submission: Omit<SurveyResponse, 'id' | 'submittedAt' | 'syncStatus'> = {
      surveyId: survey.id,
      respondent: respondent as Respondent,
      answers,
      agentId: '', // Will be set in the store
    };

    submitSurvey(submission);
    
    Alert.alert(
      'Success',
      'Survey submitted successfully',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  if (!survey) {
    return (
      <SafeAreaView style={styles.container}>
        <Stack.Screen options={{ title: 'Survey' }} />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading survey...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: survey.title }} />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Survey Info */}
          <View style={styles.surveyInfo}>
            <Text style={styles.surveyTitle}>{survey.title}</Text>
            <Text style={styles.surveyDescription}>{survey.description}</Text>
            <Text style={styles.locationText}>
              {survey.county} → {survey.subCounty} → {survey.ward} → {survey.village}
            </Text>
          </View>

          {/* Respondent Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('respondentDetails')}</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('name')} *</Text>
              <TextInput
                style={[styles.input, errors.name && styles.inputError]}
                value={respondent.name || ''}
                onChangeText={(text) => setRespondent(prev => ({ ...prev, name: text }))}
                placeholder={t('name')}
                placeholderTextColor="#666"
                testID="respondent-name"
              />
              {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('age')} *</Text>
              <TextInput
                style={[styles.input, errors.age && styles.inputError]}
                value={respondent.age?.toString() || ''}
                onChangeText={(text) => setRespondent(prev => ({ 
                  ...prev, 
                  age: text ? parseInt(text, 10) : undefined 
                }))}
                placeholder={t('age')}
                placeholderTextColor="#666"
                keyboardType="numeric"
                testID="respondent-age"
              />
              {errors.age && <Text style={styles.errorText}>{errors.age}</Text>}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('sex')} *</Text>
              <View style={styles.radioGroup}>
                {['Male', 'Female', 'Other'].map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={styles.radioOption}
                    onPress={() => setRespondent(prev => ({ 
                      ...prev, 
                      sex: option as 'Male' | 'Female' | 'Other' 
                    }))}
                    testID={`sex-${option.toLowerCase()}`}
                  >
                    <View style={[
                      styles.radioCircle, 
                      respondent.sex === option && styles.radioSelected
                    ]} />
                    <Text style={styles.radioText}>{t(option.toLowerCase() as any)}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              {errors.sex && <Text style={styles.errorText}>{errors.sex}</Text>}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('phoneNumber')} *</Text>
              <TextInput
                style={[styles.input, errors.phoneNumber && styles.inputError]}
                value={respondent.phoneNumber || ''}
                onChangeText={(text) => setRespondent(prev => ({ ...prev, phoneNumber: text }))}
                placeholder={t('phoneNumber')}
                placeholderTextColor="#666"
                keyboardType="phone-pad"
                testID="respondent-phone"
              />
              {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('consent')} *</Text>
              <View style={styles.radioGroup}>
                <TouchableOpacity
                  style={styles.radioOption}
                  onPress={() => setRespondent(prev => ({ ...prev, consent: true }))}
                  testID="consent-yes"
                >
                  <View style={[
                    styles.radioCircle, 
                    respondent.consent === true && styles.radioSelected
                  ]} />
                  <Text style={styles.radioText}>{t('yes')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.radioOption}
                  onPress={() => setRespondent(prev => ({ ...prev, consent: false }))}
                  testID="consent-no"
                >
                  <View style={[
                    styles.radioCircle, 
                    respondent.consent === false && styles.radioSelected
                  ]} />
                  <Text style={styles.radioText}>{t('no')}</Text>
                </TouchableOpacity>
              </View>
              {errors.consent && <Text style={styles.errorText}>{errors.consent}</Text>}
            </View>
          </View>

          {/* Survey Questions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Survey Questions</Text>
            
            {survey.questions.map((question) => (
              <FormField
                key={question.id}
                question={question}
                value={answers[question.id]}
                onValueChange={(value) => setAnswers(prev => ({ ...prev, [question.id]: value }))}
                error={errors[question.id]}
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
            testID="submit-button"
          >
            <Text style={styles.submitButtonText}>
              {isSubmitting ? '...' : t('submit')}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  surveyInfo: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  surveyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  surveyDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  locationText: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  inputError: {
    borderColor: '#000',
    borderWidth: 2,
  },
  radioGroup: {
    flexDirection: 'row',
    gap: 20,
    flexWrap: 'wrap',
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  radioSelected: {
    borderColor: '#000',
    backgroundColor: '#000',
  },
  radioText: {
    fontSize: 16,
    color: '#000',
  },
  errorText: {
    color: '#000',
    fontSize: 14,
    marginTop: 4,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  submitButton: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#666',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});