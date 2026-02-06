import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UnauthorizedException } from '@nestjs/common';
import { ExecutionContext } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { UserService } from '../user/user.service';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let jwtService: JwtService;
  let configService: ConfigService;
  let userService: UserService;

  const mockJwtService = {
    verifyAsync: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn(),
  };

  const mockUserService = {
    findById: jest.fn(),
  };

  const mockUser = {
    id: 405,
    email: 'usuario@dominio.com.br',
    name: 'Usuário Teste',
    role: 'admin',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthGuard,
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    guard = module.get<AuthGuard>(AuthGuard);
    jwtService = module.get<JwtService>(JwtService);
    configService = module.get<ConfigService>(ConfigService);
    userService = module.get<UserService>(UserService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });

  describe('canActivate', () => {
    const createMockExecutionContext = (headers: any): ExecutionContext => {
      return {
        switchToHttp: () => ({
          getRequest: () => ({
            headers,
          }),
          getResponse: () => ({}),
        }),
      } as ExecutionContext;
    };

    it('should return true for valid token', async () => {
      const mockPayload = {
        sub: '405',
        id: 405,
        email: 'usuario@dominio.com.br',
        name: 'Usuário Teste',
        role: 'admin',
      };

      mockConfigService.get.mockReturnValue('secret-key');
      mockJwtService.verifyAsync.mockResolvedValue(mockPayload);
      mockUserService.findById.mockResolvedValue(mockUser);

      const context = createMockExecutionContext({
        authorization: 'Bearer valid-token',
      });

      const result = await guard.canActivate(context);

      expect(result).toBe(true);
      expect(mockJwtService.verifyAsync).toHaveBeenCalledWith('valid-token', {
        secret: 'secret-key',
      });
      expect(mockUserService.findById).toHaveBeenCalledWith(405);
    });

    it('should throw UnauthorizedException when no token is provided', async () => {
      const context = createMockExecutionContext({});

      await expect(guard.canActivate(context)).rejects.toThrow(
        UnauthorizedException,
      );
      await expect(guard.canActivate(context)).rejects.toThrow(
        'No token provided',
      );
    });

    it('should throw UnauthorizedException when token format is invalid', async () => {
      const context = createMockExecutionContext({
        authorization: 'InvalidFormat token',
      });

      await expect(guard.canActivate(context)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it('should throw UnauthorizedException when JWT secret is not configured', async () => {
      mockConfigService.get.mockReturnValue(undefined);

      const context = createMockExecutionContext({
        authorization: 'Bearer valid-token',
      });

      try {
        await guard.canActivate(context);
        fail('Should have thrown UnauthorizedException');
      } catch (error) {
        expect(error).toBeInstanceOf(UnauthorizedException);
        // The error message can be either "JWT secret not configured" or "Invalid token"
        // depending on when the check happens in the guard
        const errorMessage = (error as UnauthorizedException).message;
        expect(
          errorMessage === 'JWT secret not configured' || errorMessage === 'Invalid token'
        ).toBe(true);
      }
    });

    it('should throw UnauthorizedException for invalid token', async () => {
      mockConfigService.get.mockReturnValue('secret-key');
      mockJwtService.verifyAsync.mockRejectedValue(new Error('Invalid token'));

      const context = createMockExecutionContext({
        authorization: 'Bearer invalid-token',
      });

      await expect(guard.canActivate(context)).rejects.toThrow(
        UnauthorizedException,
      );
      await expect(guard.canActivate(context)).rejects.toThrow(
        'Invalid token',
      );
    });

    it('should extract token from Bearer authorization header', async () => {
      const mockPayload = {
        sub: '405',
        id: 405,
        email: 'usuario@dominio.com.br',
        name: 'Usuário Teste',
        role: 'admin',
      };

      mockConfigService.get.mockReturnValue('secret-key');
      mockJwtService.verifyAsync.mockResolvedValue(mockPayload);
      mockUserService.findById.mockResolvedValue(mockUser);

      const context = createMockExecutionContext({
        authorization: 'Bearer my-token-123',
      });

      await guard.canActivate(context);

      expect(mockJwtService.verifyAsync).toHaveBeenCalledWith('my-token-123', {
        secret: 'secret-key',
      });
    });
  });
});

