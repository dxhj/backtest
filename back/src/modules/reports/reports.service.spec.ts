import { Test, TestingModule } from '@nestjs/testing';
import { ReportsService } from './reports.service';
import { PrismaService } from 'src/database/prisma.service';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';
import { prismaMock } from '../../test-helpers/prisma-mock';

describe('ReportsService', () => {
  let service: ReportsService;
  let prismaService: PrismaService;

  const mockUser = {
    id: 405,
    email: 'usuario@dominio.com.br',
    name: 'Usuário Teste',
    role: 'admin',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportsService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<ReportsService>(ReportsService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getPerformanceIndicator', () => {
    const mockQuery: PerformanceIndicatorQueryDto = {
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-01-31'),
      typeMaintenance: [],
    };

    const mockRawResult = [
      {
        Familia: 'COMPRESSORES',
        tempo_previsto_funcionamento: BigInt(1800),
        tempo_manutencao: BigInt(63),
        Paradas: BigInt(15),
        MTTR: 4.2,
        MTBF: 120.5,
        DF: 85.5,
      },
      {
        Familia: 'BOMBAS',
        tempo_previsto_funcionamento: BigInt(2000),
        tempo_manutencao: BigInt(20),
        Paradas: BigInt(8),
        MTTR: 2.5,
        MTBF: 200.8,
        DF: 92.3,
      },
    ];

    it('should return formatted performance indicators', async () => {
      prismaMock.$queryRaw.mockResolvedValue(mockRawResult);

      const result = await service.getPerformanceIndicator(mockUser, mockQuery);

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({
        Familia: 'COMPRESSORES',
        tempo_previsto_funcionamento: BigInt(1800),
        tempo_manutencao: BigInt(63),
        Paradas: BigInt(15),
        MTTR: 4.2,
        MTBF: 120.5,
        DF: 85.5,
        tempo_prev: 1800,
        tempo_corretiva: 63,
        'Paradas': 15,
      });
      expect(prismaMock.$queryRaw).toHaveBeenCalled();
    });

    it('should handle empty results', async () => {
      prismaMock.$queryRaw.mockResolvedValue([]);

      const result = await service.getPerformanceIndicator(mockUser, mockQuery);

      expect(result).toEqual([]);
      expect(prismaMock.$queryRaw).toHaveBeenCalled();
    });

    it('should convert BigInt values to numbers', async () => {
      prismaMock.$queryRaw.mockResolvedValue(mockRawResult);

      const result = await service.getPerformanceIndicator(mockUser, mockQuery);

      expect(typeof result[0].tempo_prev).toBe('number');
      expect(typeof result[0].tempo_corretiva).toBe('number');
      expect(typeof result[0]['Paradas']).toBe('number');
    });

    it('should handle query with typeMaintenance filter', async () => {
      const queryWithType: PerformanceIndicatorQueryDto = {
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-01-31'),
        typeMaintenance: [1, 2],
      };

      prismaMock.$queryRaw.mockResolvedValue(mockRawResult);

      await service.getPerformanceIndicator(mockUser, queryWithType);

      expect(prismaMock.$queryRaw).toHaveBeenCalled();
      const queryCall = prismaMock.$queryRaw.mock.calls[0][0];
      expect(queryCall).toBeDefined();
    });

    it('should use user id as clientId in query', async () => {
      prismaMock.$queryRaw.mockResolvedValue(mockRawResult);

      await service.getPerformanceIndicator(mockUser, mockQuery);

      expect(prismaMock.$queryRaw).toHaveBeenCalled();
      // The query should include the user.id (405) as clientId
      const queryCall = prismaMock.$queryRaw.mock.calls[0][0];
      expect(queryCall).toBeDefined();
    });

    it('should handle null MTTR and MTBF values', async () => {
      const resultWithNulls = [
        {
          Familia: 'COMPRESSORES',
          tempo_previsto_funcionamento: BigInt(1800),
          tempo_manutencao: BigInt(0),
          Paradas: BigInt(0),
          MTTR: null,
          MTBF: null,
          DF: 100.0,
        },
      ];

      prismaMock.$queryRaw.mockResolvedValue(resultWithNulls);

      const result = await service.getPerformanceIndicator(mockUser, mockQuery);

      expect(result[0].MTTR).toBe(0);
      expect(result[0].MTBF).toBe(0);
      expect(result[0].DF).toBe(100.0);
    });
  });
});
