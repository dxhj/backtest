import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

interface MockUser {
  id: number;
  email: string;
  password: string;
  name: string;
  role?: string;
}

@Injectable()
export class AuthService {
  // Mocked user data
  private readonly mockUsers: MockUser[] = [
    {
      id: 405,
      email: 'usuario@dominio.com.br',
      password: '123456',
      name: 'Usuário Teste',
      role: 'admin',
    },
    {
      id: 2,
      email: 'admin@dominio.com.br',
      password: 'admin123',
      name: 'Administrador',
      role: 'admin',
    },
    {
      id: 3,
      email: 'test@example.com',
      password: 'test123',
      name: 'Test User',
      role: 'user',
    },
  ];

  constructor(private jwtService: JwtService) {}

  async login(email: string, password: string): Promise<{ access_token: string }> {
    // Find user in mocked data
    const user = this.mockUsers.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      email: user.email,
      sub: user.id.toString(),
      name: user.name,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async verifyToken(token: string): Promise<any> {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}

