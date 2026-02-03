import { Injectable } from '@nestjs/common';
import { User } from './user.entity';

@Injectable()
export class UserService {
  // Mocked user data
  private readonly mockUsers: User[] = [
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

  async findByEmail(email: string): Promise<User | undefined> {
    return this.mockUsers.find((u) => u.email === email);
  }

  async findByEmailAndPassword(
    email: string,
    password: string,
  ): Promise<User | undefined> {
    return this.mockUsers.find(
      (u) => u.email === email && u.password === password,
    );
  }

  async findById(id: number): Promise<User | undefined> {
    return this.mockUsers.find((u) => u.id === id);
  }

  async findAll(): Promise<User[]> {
    return this.mockUsers;
  }
}

