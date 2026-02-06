import { Test, TestingModule } from '@nestjs/testing';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';
import { PrismaService } from 'src/database/prisma.service';
import { prismaMock } from '../../test-helpers/prisma-mock';
import { AuthGuard } from '../auth/auth.guard';

describe('ReportsController', () => {
  let controller: ReportsController;
  let service: ReportsService;

  const mockReportsService = {
    getPerformanceIndicator: jest.fn(),
  };

  const mockUser = {
    id: 405,
    email: 'usuario@dominio.com.br',
    name: 'Usuário Teste',
    role: 'admin',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReportsController],
      providers: [
        {
          provide: ReportsService,
          useValue: mockReportsService,
        },
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ReportsController>(ReportsController);
    service = module.get<ReportsService>(ReportsService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getPerformanceIndicator', () => {
    const mockQuery: PerformanceIndicatorQueryDto = {
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-01-31'),
      typeMaintenance: [],
    };

    const mockResult = [
      {
        Familia: 'COMPRESSORES',
        DF: 85.5,
        MTBF: 120.5,
        MTTR: 4.2,
        Paradas: 15,
        tempo_prev: 1800,
        tempo_corretiva: 63,
      },
    ];

    it('should return performance indicators', async () => {
      mockReportsService.getPerformanceIndicator.mockResolvedValue(mockResult);

      const result = await controller.getPerformanceIndicator(mockUser, mockQuery);

      expect(result).toEqual(mockResult);
      expect(mockReportsService.getPerformanceIndicator).toHaveBeenCalledWith(
        mockUser,
        mockQuery,
      );
    });

    it('should pass user and query to service', async () => {
      mockReportsService.getPerformanceIndicator.mockResolvedValue([]);

      await controller.getPerformanceIndicator(mockUser, mockQuery);

      expect(mockReportsService.getPerformanceIndicator).toHaveBeenCalledTimes(1);
      expect(mockReportsService.getPerformanceIndicator).toHaveBeenCalledWith(
        mockUser,
        mockQuery,
      );
    });

    it('should handle query with typeMaintenance', async () => {
      const queryWithType: PerformanceIndicatorQueryDto = {
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-01-31'),
        typeMaintenance: [1, 2],
      };

      mockReportsService.getPerformanceIndicator.mockResolvedValue(mockResult);

      await controller.getPerformanceIndicator(mockUser, queryWithType);

      expect(mockReportsService.getPerformanceIndicator).toHaveBeenCalledWith(
        mockUser,
        queryWithType,
      );
    });
  });
});







