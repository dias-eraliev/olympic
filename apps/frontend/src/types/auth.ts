export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'operator';
  avatar?: string;
  faceDescriptor?: Float32Array;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface FaceLoginResult {
  success: boolean;
  user?: User;
  confidence?: number;
  error?: string;
}
