import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findByEmail', () => {
    it('should return user when email exists', async () => {
      const user = await service.findByEmail('usuario@dominio.com.br');

      expect(user).toBeDefined();
      expect(user?.email).toBe('usuario@dominio.com.br');
      expect(user?.id).toBe(405);
    });

    it('should return undefined when email does not exist', async () => {
      const user = await service.findByEmail('nonexistent@email.com');

      expect(user).toBeUndefined();
    });
  });

  describe('findByEmailAndPassword', () => {
    it('should return user when email and password match', async () => {
      const user = await service.findByEmailAndPassword(
        'usuario@dominio.com.br',
        '123456',
      );

      expect(user).toBeDefined();
      expect(user?.email).toBe('usuario@dominio.com.br');
      expect(user?.password).toBe('123456');
    });

    it('should return undefined when email does not match', async () => {
      const user = await service.findByEmailAndPassword(
        'wrong@email.com',
        '123456',
      );

      expect(user).toBeUndefined();
    });

    it('should return undefined when password does not match', async () => {
      const user = await service.findByEmailAndPassword(
        'usuario@dominio.com.br',
        'wrongpassword',
      );

      expect(user).toBeUndefined();
    });

    it('should return undefined when both email and password do not match', async () => {
      const user = await service.findByEmailAndPassword(
        'wrong@email.com',
        'wrongpassword',
      );

      expect(user).toBeUndefined();
    });
  });

  describe('findById', () => {
    it('should return user when id exists', async () => {
      const user = await service.findById(405);

      expect(user).toBeDefined();
      expect(user?.id).toBe(405);
      expect(user?.email).toBe('usuario@dominio.com.br');
    });

    it('should return undefined when id does not exist', async () => {
      const user = await service.findById(999);

      expect(user).toBeUndefined();
    });
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      const users = await service.findAll();

      expect(users).toBeDefined();
      expect(Array.isArray(users)).toBe(true);
      expect(users.length).toBeGreaterThan(0);
    });

    it('should return users with correct structure', async () => {
      const users = await service.findAll();

      users.forEach((user) => {
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('email');
        expect(user).toHaveProperty('password');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('role');
      });
    });
  });
});




