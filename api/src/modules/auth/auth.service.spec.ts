import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;
  let userService: UserService;

  const mockJwtService = {
    sign: jest.fn(),
    verify: jest.fn(),
  };

  const mockUserService = {
    findByEmailAndPassword: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);
    userService = module.get<UserService>(UserService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('login', () => {
    const mockUser = {
      id: 405,
      email: 'usuario@dominio.com.br',
      password: '123456',
      name: 'Usuário Teste',
      role: 'admin',
    };

    it('should return access token for valid credentials', async () => {
      const mockToken = 'mock-jwt-token';
      mockUserService.findByEmailAndPassword.mockResolvedValue(mockUser);
      mockJwtService.sign.mockReturnValue(mockToken);

      const result = await service.login(mockUser.email, mockUser.password);

      expect(result).toEqual({ access_token: mockToken });
      expect(mockUserService.findByEmailAndPassword).toHaveBeenCalledWith(
        mockUser.email,
        mockUser.password,
      );
      expect(mockJwtService.sign).toHaveBeenCalledWith({
        id: mockUser.id,
        email: mockUser.email,
        sub: mockUser.id.toString(),
        name: mockUser.name,
        role: mockUser.role,
      });
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      mockUserService.findByEmailAndPassword.mockResolvedValue(undefined);

      await expect(
        service.login('invalid@email.com', 'wrongpassword'),
      ).rejects.toThrow(UnauthorizedException);
      await expect(
        service.login('invalid@email.com', 'wrongpassword'),
      ).rejects.toThrow('Invalid credentials');
    });

    it('should throw UnauthorizedException when user is not found', async () => {
      mockUserService.findByEmailAndPassword.mockResolvedValue(null);

      await expect(
        service.login('nonexistent@email.com', 'password'),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('verifyToken', () => {
    it('should return payload for valid token', async () => {
      const mockPayload = {
        id: 405,
        email: 'usuario@dominio.com.br',
        sub: '405',
        name: 'Usuário Teste',
        role: 'admin',
      };
      mockJwtService.verify.mockReturnValue(mockPayload);

      const result = await service.verifyToken('valid-token');

      expect(result).toEqual(mockPayload);
      expect(mockJwtService.verify).toHaveBeenCalledWith('valid-token');
    });

    it('should throw UnauthorizedException for invalid token', async () => {
      mockJwtService.verify.mockImplementation(() => {
        throw new Error('Invalid token');
      });

      await expect(service.verifyToken('invalid-token')).rejects.toThrow(
        UnauthorizedException,
      );
      await expect(service.verifyToken('invalid-token')).rejects.toThrow(
        'Invalid token',
      );
    });

    it('should throw UnauthorizedException when token verification fails', async () => {
      mockJwtService.verify.mockImplementation(() => {
        throw new Error('Token expired');
      });

      await expect(service.verifyToken('expired-token')).rejects.toThrow(
        UnauthorizedException,
      );
    });
  });
});




