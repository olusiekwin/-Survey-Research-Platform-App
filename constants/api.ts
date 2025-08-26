export const API_BASE_URL = 'https://your-flask-api.com/api';

// Mock data for development
export const MOCK_USER = {
  id: 'agent_001',
  email: 'agent@example.com',
  name: 'John Kamau',
  role: 'field_agent',
  token: 'mock_jwt_token_123'
};

export const MOCK_SURVEYS = [
  {
    id: 'survey_001',
    title: 'Household Income Survey',
    description: 'Survey to collect data on household income and expenditure patterns in rural Kenya.',
    county: 'Nairobi',
    subCounty: 'Westlands',
    ward: 'Parklands',
    village: 'Highridge',
    questions: [
      {
        id: 'q1',
        type: 'number' as const,
        question: 'What is your monthly household income (KES)?',
        required: true,
        validation: { min: 0, max: 1000000 }
      },
      {
        id: 'q2',
        type: 'multiple-choice' as const,
        question: 'What is your primary source of income?',
        required: true,
        options: ['Employment', 'Business', 'Agriculture', 'Other']
      },
      {
        id: 'q3',
        type: 'text' as const,
        question: 'What are your main monthly expenses?',
        required: false
      }
    ],
    isActive: true,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'survey_002',
    title: 'Healthcare Access Survey',
    description: 'Assessment of healthcare accessibility and quality in rural communities.',
    county: 'Kiambu',
    subCounty: 'Thika',
    ward: 'Hospital',
    village: 'Makongeni',
    questions: [
      {
        id: 'q1',
        type: 'dropdown' as const,
        question: 'How often do you visit a healthcare facility?',
        required: true,
        options: ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Never']
      },
      {
        id: 'q2',
        type: 'boolean' as const,
        question: 'Do you have health insurance?',
        required: true
      },
      {
        id: 'q3',
        type: 'text' as const,
        question: 'What challenges do you face accessing healthcare?',
        required: false
      }
    ],
    isActive: true,
    createdAt: '2024-01-20T14:30:00Z'
  },
  {
    id: 'survey_003',
    title: 'Education Quality Assessment',
    description: 'Evaluation of education quality and accessibility in primary schools.',
    county: 'Nakuru',
    subCounty: 'Nakuru East',
    ward: 'Biashara',
    village: 'Section 58',
    questions: [
      {
        id: 'q1',
        type: 'number' as const,
        question: 'How many children in your household attend school?',
        required: true,
        validation: { min: 0, max: 20 }
      },
      {
        id: 'q2',
        type: 'multiple-choice' as const,
        question: 'What is the biggest challenge in your child\'s education?',
        required: true,
        options: ['School fees', 'Distance to school', 'Quality of teaching', 'Learning materials', 'Other']
      }
    ],
    isActive: true,
    createdAt: '2024-01-25T09:15:00Z'
  }
];

export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  REFRESH_TOKEN: '/auth/refresh',
  SURVEYS: '/surveys',
  SUBMISSIONS: '/submissions',
  SYNC: '/sync',
} as const;

export const STORAGE_KEYS = {
  USER_TOKEN: 'user_token',
  USER_DATA: 'user_data',
  SURVEYS: 'surveys',
  PENDING_SUBMISSIONS: 'pending_submissions',
  LANGUAGE: 'selected_language',
} as const;