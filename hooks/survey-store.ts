import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import { API_BASE_URL, API_ENDPOINTS, STORAGE_KEYS, MOCK_SURVEYS } from '@/constants/api';
import { useAuth } from './auth-store';
import type { Survey, SurveyResponse, ApiResponse } from '@/types/survey';

export const [SurveyProvider, useSurveys] = createContextHook(() => {
  const { user } = useAuth();
  const [pendingSubmissions, setPendingSubmissions] = useState<SurveyResponse[]>([]);
  const [isOnline, setIsOnline] = useState(true);
  const queryClient = useQueryClient();

  // Load pending submissions from storage
  useEffect(() => {
    loadPendingSubmissions();
  }, []);

  const loadPendingSubmissions = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.PENDING_SUBMISSIONS);
      if (stored) {
        setPendingSubmissions(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading pending submissions:', error);
    }
  };

  const savePendingSubmissions = async (submissions: SurveyResponse[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PENDING_SUBMISSIONS, JSON.stringify(submissions));
      setPendingSubmissions(submissions);
    } catch (error) {
      console.error('Error saving pending submissions:', error);
    }
  };

  // Fetch surveys assigned to the agent
  const surveysQuery = useQuery({
    queryKey: ['surveys', user?.id],
    queryFn: async (): Promise<Survey[]> => {
      if (!user?.token) throw new Error('No auth token');

      // Mock data for development - remove this in production
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
      await AsyncStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(MOCK_SURVEYS));
      return MOCK_SURVEYS;
      
      // Real API call (commented out for development)
      /*
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.SURVEYS}`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch surveys');
      }

      const data: ApiResponse<Survey[]> = await response.json();
      if (!data.success || !data.data) {
        throw new Error(data.message || 'Failed to fetch surveys');
      }

      // Cache surveys locally
      await AsyncStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(data.data));
      return data.data;
      */
    },
    enabled: !!user?.token,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Submit survey response
  const submitSurveyMutation = useMutation({
    mutationFn: async (response: Omit<SurveyResponse, 'id' | 'submittedAt' | 'syncStatus'>): Promise<SurveyResponse> => {
      const submission: SurveyResponse = {
        ...response,
        id: `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        submittedAt: new Date().toISOString(),
        syncStatus: 'pending',
        agentId: user?.id || '',
      };

      // Always save locally first
      const updated = [...pendingSubmissions, submission];
      await savePendingSubmissions(updated);

      // Try to sync immediately if online
      if (isOnline && user?.token) {
        try {
          const syncResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.SUBMISSIONS}`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${user.token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(submission),
          });

          if (syncResponse.ok) {
            submission.syncStatus = 'synced';
            const syncedSubmissions = updated.map(s => 
              s.id === submission.id ? { ...s, syncStatus: 'synced' as const } : s
            );
            await savePendingSubmissions(syncedSubmissions);
          }
        } catch (error) {
          console.error('Sync failed, keeping as pending:', error);
        }
      }

      return submission;
    },
  });

  // Sync pending submissions
  const syncMutation = useMutation({
    mutationFn: async (): Promise<void> => {
      if (!user?.token) throw new Error('No auth token');

      const toSync = pendingSubmissions.filter(s => s.syncStatus === 'pending');
      if (toSync.length === 0) return;

      const results = await Promise.allSettled(
        toSync.map(async (submission) => {
          const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.SUBMISSIONS}`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${user.token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(submission),
          });

          if (!response.ok) {
            throw new Error(`Failed to sync submission ${submission.id}`);
          }

          return submission.id;
        })
      );

      // Update sync status based on results
      const updated = pendingSubmissions.map(submission => {
        const resultIndex = toSync.findIndex(s => s.id === submission.id);
        if (resultIndex === -1) return submission;

        const result = results[resultIndex];
        return {
          ...submission,
          syncStatus: result.status === 'fulfilled' ? 'synced' as const : 'error' as const,
        };
      });

      await savePendingSubmissions(updated);
    },
  });

  // Check for duplicate phone numbers
  const checkDuplicatePhone = (phoneNumber: string, excludeId?: string): boolean => {
    return pendingSubmissions.some(submission => 
      submission.respondent.phoneNumber === phoneNumber && 
      submission.id !== excludeId
    );
  };

  // Delete pending submission
  const deletePendingSubmission = async (id: string) => {
    const updated = pendingSubmissions.filter(s => s.id !== id);
    await savePendingSubmissions(updated);
  };

  // Update pending submission
  const updatePendingSubmission = async (id: string, updates: Partial<SurveyResponse>) => {
    const updated = pendingSubmissions.map(s => 
      s.id === id ? { ...s, ...updates } : s
    );
    await savePendingSubmissions(updated);
  };

  return {
    surveys: surveysQuery.data || [],
    isLoadingSurveys: surveysQuery.isLoading,
    surveysError: surveysQuery.error?.message,
    refetchSurveys: surveysQuery.refetch,
    
    pendingSubmissions,
    submitSurvey: submitSurveyMutation.mutate,
    isSubmitting: submitSurveyMutation.isPending,
    submitError: submitSurveyMutation.error?.message,
    
    syncPending: syncMutation.mutate,
    isSyncing: syncMutation.isPending,
    syncError: syncMutation.error?.message,
    
    checkDuplicatePhone,
    deletePendingSubmission,
    updatePendingSubmission,
    
    isOnline,
    setIsOnline,
  };
});