import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthState, LoginCredentials, FaceLoginResult } from '../types/auth';
import { euclideanDistance } from '../utils/faceUtils';
import { mockUsers, mockPasswords } from '../data/authData';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  loginWithFace: (faceDescriptor: Float32Array) => Promise<FaceLoginResult>;
  logout: () => void;
  registerFace: (userId: string, faceDescriptor: Float32Array) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);


export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: true,
  });

  useEffect(() => {
    // Проверяем сохраненную сессию при загрузке
    const savedUser = localStorage.getItem('olympic_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setAuthState({
          isAuthenticated: true,
          user,
          loading: false,
        });
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('olympic_user');
        setAuthState({
          isAuthenticated: false,
          user: null,
          loading: false,
        });
      }
    } else {
      setAuthState({
        isAuthenticated: false,
        user: null,
        loading: false,
      });
    }
  }, []);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    const { username, password } = credentials;
    
    const user = mockUsers.find(u => u.username === username);
    if (user && mockPasswords[username] === password) {
      setAuthState({
        isAuthenticated: true,
        user,
        loading: false,
      });
      localStorage.setItem('olympic_user', JSON.stringify(user));
      return true;
    }
    
    return false;
  };

  const loginWithFace = async (faceDescriptor: Float32Array): Promise<FaceLoginResult> => {
    try {
      // Получаем сохраненные дескрипторы лиц
      const savedFaces = localStorage.getItem('olympic_faces');
      if (!savedFaces) {
        return {
          success: false,
          error: 'Нет зарегистрированных лиц',
        };
      }

      const facesData = JSON.parse(savedFaces);
      let bestMatch: { user: User; distance: number } | null = null;

      // Сравниваем дескрипторы лиц
      for (const faceData of facesData) {
        const savedDescriptor = new Float32Array(faceData.descriptor);
        const distance = euclideanDistance(faceDescriptor, savedDescriptor);
        
        if (!bestMatch || distance < bestMatch.distance) {
          const user = mockUsers.find(u => u.id === faceData.userId);
          if (user) {
            bestMatch = { user, distance };
          }
        }
      }

      // Порог для распознавания (чем меньше, тем строже)
      const threshold = 0.6;
      
      if (bestMatch && bestMatch.distance < threshold) {
        const confidence = Math.max(0, (1 - bestMatch.distance / threshold) * 100);
        
        setAuthState({
          isAuthenticated: true,
          user: bestMatch.user,
          loading: false,
        });
        localStorage.setItem('olympic_user', JSON.stringify(bestMatch.user));
        
        return {
          success: true,
          user: bestMatch.user,
          confidence,
        };
      }

      return {
        success: false,
        error: 'Лицо не распознано',
      };
    } catch (error) {
      console.error('Face login error:', error);
      return {
        success: false,
        error: 'Ошибка при распознавании лица',
      };
    }
  };

  const registerFace = async (userId: string, faceDescriptor: Float32Array): Promise<boolean> => {
    try {
      const savedFaces = localStorage.getItem('olympic_faces');
      const facesData = savedFaces ? JSON.parse(savedFaces) : [];
      
      // Удаляем старые записи для этого пользователя
      const filteredFaces = facesData.filter((face: { userId: string }) => face.userId !== userId);
      
      // Добавляем новую запись
      filteredFaces.push({
        userId,
        descriptor: Array.from(faceDescriptor),
        timestamp: Date.now(),
      });
      
      localStorage.setItem('olympic_faces', JSON.stringify(filteredFaces));
      return true;
    } catch (error) {
      console.error('Face registration error:', error);
      return false;
    }
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false,
    });
    localStorage.removeItem('olympic_user');
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        loginWithFace,
        logout,
        registerFace,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
