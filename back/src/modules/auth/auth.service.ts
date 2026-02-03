import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(email: string, password: string): Promise<{ access_token: string }> {
    // TODO: Replace with actual user validation logic
    // This is a basic example - you should validate against your database
    if (email === 'usuario@dominio.com.br' && password === '123456') {
      const payload = { email, sub: '1' }; // sub is typically the user ID
      return {
        access_token: this.jwtService.sign(payload),
      };
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  async verifyToken(token: string): Promise<any> {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}

