import type { User } from '../types/auth';

// Моковые пользователи для демонстрации
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@olympic.kz',
    role: 'admin',
  },
  {
    id: '2',
    username: 'manager',
    email: 'manager@olympic.kz',
    role: 'manager',
  },
  {
    id: '3',
    username: 'operator',
    email: 'operator@olympic.kz',
    role: 'operator',
  },
];

// Моковые пароли (в реальном приложении это должно быть на сервере)
export const mockPasswords: { [key: string]: string } = {
  admin: 'admin123',
  manager: 'manager123',
  operator: 'operator123',
};
