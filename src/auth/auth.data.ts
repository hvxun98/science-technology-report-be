import * as bcrypt from 'bcryptjs';

export interface User {
  id: number;
  username: string;
  password: string;
  name: string;
  role: string;
}

const hashedPassword = bcrypt.hashSync('admin123', 10);

export const USERS: User[] = [
  { id: 1, username: 'admin', password: hashedPassword, name: 'Admin NKG', role: 'admin' },
  { id: 2, username: 'analyst', password: bcrypt.hashSync('analyst123', 10), name: 'Chuyên viên Phân tích', role: 'analyst' },
];
