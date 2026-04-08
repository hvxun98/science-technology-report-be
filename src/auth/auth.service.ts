import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { USERS, User } from './auth.data';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async register(username: string, password: string, name: string) {
    const exists = USERS.find((u) => u.username === username);
    if (exists) {
      throw new ConflictException('Username already exists');
    }

    const hashed = await bcrypt.hash(password, 10);
    const newUser: User = {
      id: USERS.length + 1,
      username,
      password: hashed,
      name,
      role: 'analyst',
    };
    USERS.push(newUser);

    const { password: _, ...result } = newUser;
    return result;
  }

  async login(username: string, password: string) {
    const user = USERS.find((u) => u.username === username);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, username: user.username, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user: { id: user.id, username: user.username, name: user.name, role: user.role },
    };
  }

  async getProfile(userId: number) {
    const user = USERS.find((u) => u.id === userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    const { password: _, ...result } = user;
    return result;
  }
}
