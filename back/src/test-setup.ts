// Mock Prisma namespace for SQL template tags
// This needs to be a complete mock to avoid importing the real Prisma client
jest.mock('../generated/prisma/client', () => {
  return {
    PrismaClient: jest.fn(),
    Prisma: {
      sql: jest.fn((strings: TemplateStringsArray, ...values: any[]) => {
        // Return a mock SQL object that can be used in tests
        return {
          strings,
          values,
          _isPrismaSql: true,
        };
      }),
      join: jest.fn((values: any[]) => {
        return values;
      }),
      empty: {},
    },
  };
});

