export const translations = {
  en: {
    // Authentication
    login: 'Login',
    email: 'Email',
    password: 'Password',
    loginButton: 'Sign In',
    loginError: 'Invalid credentials',
    networkError: 'Network error. Please try again.',
    
    // Dashboard
    dashboard: 'Dashboard',
    surveys: 'Surveys',
    noSurveys: 'No surveys assigned',
    pullToRefresh: 'Pull to refresh',
    
    // Survey Form
    respondentDetails: 'Respondent Details',
    name: 'Name',
    age: 'Age',
    sex: 'Sex',
    phoneNumber: 'Phone Number',
    consent: 'Consent',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    yes: 'Yes',
    no: 'No',
    required: 'Required',
    submit: 'Submit',
    save: 'Save',
    
    // History
    history: 'History',
    pending: 'Pending',
    synced: 'Synced',
    error: 'Error',
    noSubmissions: 'No submissions yet',
    
    // Validation
    duplicatePhone: 'Phone number already exists',
    invalidPhone: 'Invalid phone number',
    fieldRequired: 'This field is required',
    
    // Sync
    syncSuccess: 'Data synced successfully',
    syncError: 'Sync failed',
    offline: 'Offline',
    online: 'Online',
  },
  sw: {
    // Authentication
    login: 'Ingia',
    email: 'Barua pepe',
    password: 'Nenosiri',
    loginButton: 'Ingia',
    loginError: 'Taarifa za kuingia si sahihi',
    networkError: 'Hitilafu ya mtandao. Jaribu tena.',
    
    // Dashboard
    dashboard: 'Dashibodi',
    surveys: 'Utafiti',
    noSurveys: 'Hakuna utafiti uliopangwa',
    pullToRefresh: 'Vuta ili kuonyesha upya',
    
    // Survey Form
    respondentDetails: 'Maelezo ya Mhojiwa',
    name: 'Jina',
    age: 'Umri',
    sex: 'Jinsia',
    phoneNumber: 'Nambari ya Simu',
    consent: 'Idhini',
    male: 'Mwanaume',
    female: 'Mwanamke',
    other: 'Nyingine',
    yes: 'Ndiyo',
    no: 'Hapana',
    required: 'Inahitajika',
    submit: 'Wasilisha',
    save: 'Hifadhi',
    
    // History
    history: 'Historia',
    pending: 'Inasubiri',
    synced: 'Imesawazishwa',
    error: 'Hitilafu',
    noSubmissions: 'Hakuna mawasilisho bado',
    
    // Validation
    duplicatePhone: 'Nambari ya simu tayari ipo',
    invalidPhone: 'Nambari ya simu si sahihi',
    fieldRequired: 'Sehemu hii inahitajika',
    
    // Sync
    syncSuccess: 'Data imesawazishwa kikamilifu',
    syncError: 'Usawazishaji umeshindwa',
    offline: 'Nje ya mtandao',
    online: 'Mtandaoni',
  },
} as const;

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;