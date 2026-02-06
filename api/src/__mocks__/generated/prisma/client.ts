// Mock for Prisma client
export const Prisma = {
  sql: (strings: TemplateStringsArray, ...values: any[]) => ({
    strings,
    values,
  }),
  join: (values: any[]) => values,
  empty: {},
};




