import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect } from 'react';
import { API_BASE_URL, API_ENDPOINTS, STORAGE_KEYS, MOCK_USER } from '@/constants/api';
import type { User, ApiResponse } from '@/types/survey';

interface LoginCredentials {
  email: string;
  password: string;
}

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const queryClient = useQueryClient();

  // Load user from storage on app start
  useEffect(() => {
    loadUserFromStorage();
  }, []);

  const loadUserFromStorage = async () => {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      const token = await AsyncStorage.getItem(STORAGE_KEYS.USER_TOKEN);
      
      if (userData && token) {
        const parsedUser = JSON.parse(userData);
        setUser({ ...parsedUser, token });
      }
    } catch (error) {
      console.error('Error loading user from storage:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<ApiResponse<User>> => {
      // Mock login for development - remove this in production
      if (credentials.email === 'agent@example.com' && credentials.password === 'password') {
        return {
          success: true,
          data: MOCK_USER,
          message: 'Login successful'
        };
      }
      
      // Real API call (commented out for development)
      /*
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.LOGIN}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      return response.json();
      */
      
      throw new Error('Invalid credentials');
    },
    onSuccess: async (data) => {
      if (data.success && data.data) {
        const userData = data.data;
        setUser(userData);
        
        // Store user data and token
        await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify({
          id: userData.id,
          email: userData.email,
          name: userData.name,
          role: userData.role,
        }));
        await AsyncStorage.setItem(STORAGE_KEYS.USER_TOKEN, userData.token);
      }
    },
  });

  const logout = async () => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER_DATA,
        STORAGE_KEYS.USER_TOKEN,
      ]);
      setUser(null);
      queryClient.clear();
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const login = (credentials: LoginCredentials) => {
    return loginMutation.mutate(credentials);
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    loginError: loginMutation.error?.message,
    isLoggingIn: loginMutation.isPending,
  };
});