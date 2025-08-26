import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { useLanguage } from '@/hooks/language-store';
import type { Question } from '@/types/survey';

interface FormFieldProps {
  question: Question;
  value: any;
  onValueChange: (value: any) => void;
  error?: string;
}

export default function FormField({ question, value, onValueChange, error }: FormFieldProps) {
  const { t } = useLanguage();

  const renderInput = () => {
    switch (question.type) {
      case 'text':
        return (
          <TextInput
            style={[styles.textInput, error && styles.inputError]}
            value={value || ''}
            onChangeText={onValueChange}
            placeholder={question.required ? `${question.question} *` : question.question}
            placeholderTextColor="#666"
            testID={`input-${question.id}`}
          />
        );

      case 'number':
        return (
          <TextInput
            style={[styles.textInput, error && styles.inputError]}
            value={value?.toString() || ''}
            onChangeText={(text) => onValueChange(text ? parseInt(text, 10) : null)}
            placeholder={question.required ? `${question.question} *` : question.question}
            placeholderTextColor="#666"
            keyboardType="numeric"
            testID={`input-${question.id}`}
          />
        );

      case 'dropdown':
        return (
          <View style={[styles.dropdownContainer, error && styles.inputError]}>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => {
                // In a real app, you'd show a picker modal here
                console.log('Show dropdown options:', question.options);
              }}
              testID={`dropdown-${question.id}`}
            >
              <Text style={[styles.dropdownText, !value && styles.placeholder]}>
                {value || (question.required ? `${question.question} *` : question.question)}
              </Text>
              <ChevronDown size={20} color="#666" />
            </TouchableOpacity>
          </View>
        );

      case 'multiple-choice':
        return (
          <View style={styles.multipleChoiceContainer}>
            {question.options?.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.radioOption}
                onPress={() => onValueChange(option)}
                testID={`radio-${question.id}-${index}`}
              >
                <View style={[styles.radioCircle, value === option && styles.radioSelected]} />
                <Text style={styles.radioText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );

      case 'boolean':
        return (
          <View style={styles.booleanContainer}>
            <TouchableOpacity
              style={styles.radioOption}
              onPress={() => onValueChange(true)}
              testID={`boolean-${question.id}-yes`}
            >
              <View style={[styles.radioCircle, value === true && styles.radioSelected]} />
              <Text style={styles.radioText}>{t('yes')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.radioOption}
              onPress={() => onValueChange(false)}
              testID={`boolean-${question.id}-no`}
            >
              <View style={[styles.radioCircle, value === false && styles.radioSelected]} />
              <Text style={styles.radioText}>{t('no')}</Text>
            </TouchableOpacity>
          </View>
        );

      case 'date':
        return (
          <TouchableOpacity
            style={[styles.dateInput, error && styles.inputError]}
            onPress={() => {
              // In a real app, you'd show a date picker here
              console.log('Show date picker');
            }}
            testID={`date-${question.id}`}
          >
            <Text style={[styles.dateText, !value && styles.placeholder]}>
              {value ? new Date(value).toLocaleDateString() : 
               (question.required ? `${question.question} *` : question.question)}
            </Text>
          </TouchableOpacity>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {question.question}
        {question.required && <Text style={styles.required}> *</Text>}
      </Text>
      {renderInput()}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  required: {
    color: '#000',
  },
  textInput: {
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
  dropdownContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  dropdownText: {
    fontSize: 16,
    color: '#000',
    flex: 1,
  },
  placeholder: {
    color: '#666',
  },
  multipleChoiceContainer: {
    gap: 12,
  },
  booleanContainer: {
    flexDirection: 'row',
    gap: 20,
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
  dateInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
  },
  dateText: {
    fontSize: 16,
    color: '#000',
  },
  errorText: {
    color: '#000',
    fontSize: 14,
    marginTop: 4,
    fontWeight: '500',
  },
});