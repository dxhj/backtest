import { mockDeep, mockReset, DeepMockProxy } from 'jest-mock-extended';

// Define a minimal PrismaClient interface for mocking
interface MockPrismaClient {
  $queryRaw: jest.Mock;
  $connect: jest.Mock;
  $disconnect: jest.Mock;
  $on: jest.Mock;
  [key: string]: any;
}

// Create a mock Prisma Client
export const prismaMock = mockDeep<MockPrismaClient>() as any;

// Reset the mock before each test
beforeEach(() => {
  mockReset(prismaMock);
});

// Export type for use in tests
export type PrismaMock = DeepMockProxy<MockPrismaClient>;
