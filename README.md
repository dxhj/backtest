# 🏭 Sistema de Indicadores de Performance de Manutenção 

<div align="center">

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

**Sistema full-stack para análise e visualização de KPIs de manutenção industrial**

[Características](#-características) • [Tecnologias](#-tecnologias) • [Instalação](#-instalação) • [Uso](#-uso) • [API](#-api) • [Testes](#-testes)

</div>

---

## 📖 Sobre o Projeto

Sistema completo de gestão e análise de indicadores de performance de manutenção industrial, desenvolvido com arquitetura moderna e boas práticas. O sistema permite monitorar a disponibilidade e eficiência de equipamentos através de métricas padronizadas da indústria, facilitando a tomada de decisões estratégicas em manutenção preventiva e corretiva.

### 🎯 Objetivo

Fornecer uma plataforma robusta para cálculo, visualização e exportação de indicadores-chave de performance (KPIs) de manutenção, agrupados por família de equipamentos, com interface intuitiva e API RESTful bem documentada.

---

## ✨ Características

### 🔐 Backend (NestJS)
- ✅ **API RESTful** completa com versionamento
- ✅ **Autenticação JWT** com guards e decorators customizados
- ✅ **Validação robusta** de dados com Zod schemas
- ✅ **Rate limiting** configurável para proteção contra abuso
- ✅ **Consultas SQL otimizadas** com Prisma Raw Queries
- ✅ **Cálculo automático** de KPIs: DF, MTBF, MTTR e Paradas
- ✅ **Filtros avançados** por período e tipo de manutenção
- ✅ **Interceptors** para padronização de respostas
- ✅ **Cobertura de testes** unitários e E2E
- ✅ **Segurança** com Helmet e CORS configurado
- ✅ **TypeScript** com tipagem forte

### 🎨 Frontend (Next.js)
- ✅ **Interface moderna e responsiva** com Tailwind CSS
- ✅ **Tabela interativa** com ordenação multi-coluna e paginação
- ✅ **Filtros de data** com validação e feedback visual
- ✅ **Exportação para Excel** com formatação profissional
- ✅ **Autenticação completa** com proteção de rotas
- ✅ **Fallback inteligente** para dados mock quando backend indisponível
- ✅ **Animações suaves** com Lottie React
- ✅ **Tratamento de erros** com mensagens traduzidas
- ✅ **Loading states** e feedback visual
- ✅ **Testes** com React Testing Library
- ✅ **App Router** do Next.js 14

---

## 🛠️ Tecnologias

### Backend
| Tecnologia | Versão | Uso |
|------------|--------|-----|
| **NestJS** | 11.0.1 | Framework principal |
| **TypeScript** | 5.7.3 | Linguagem |
| **Prisma** | 7.3.0 | ORM e gerenciamento de banco |
| **Zod** | 4.3.6 | Validação de schemas |
| **@nestjs/jwt** | 11.0.2 | Autenticação JWT |
| **@nestjs/throttler** | 6.5.0 | Rate limiting |
| **Helmet** | 8.1.0 | Segurança HTTP |
| **Jest** | 30.0.0 | Framework de testes |

### Frontend
| Tecnologia | Versão | Uso |
|------------|--------|-----|
| **Next.js** | 14.2.0 | Framework React |
| **TypeScript** | 5.1.6 | Linguagem |
| **Tailwind CSS** | 3.3.3 | Estilização |
| **Axios** | 1.4.0 | Cliente HTTP |
| **@tanstack/react-table** | 8.9.3 | Tabelas avançadas |
| **Day.js** | 1.11.9 | Manipulação de datas |
| **XLSX** | 0.18.5 | Exportação Excel |
| **Lottie React** | 2.4.1 | Animações |
| **Lucide React** | 0.263.1 | Ícones |

### Banco de Dados
- **MySQL/MariaDB** - Banco de dados relacional
- **Prisma Client** - ORM e type-safe queries

---

## 📊 Indicadores Calculados

O sistema calcula automaticamente os seguintes KPIs da indústria de manutenção:

| Indicador | Descrição | Fórmula | Unidade |
|-----------|-----------|---------|---------|
| **DF** | Disponibilidade Física | `((tempo_prev - tempo_corretiva) / tempo_prev) × 100` | % |
| **MTBF** | Mean Time Between Failures | `(tempo_prev - tempo_corretiva) / Paradas` | horas |
| **MTTR** | Mean Time To Repair | `tempo_corretiva / Paradas` | horas |
| **Paradas** | Quantidade de ordens de serviço | Contagem de paradas no período | unidade |

> **Nota:** Quando `Paradas = 0`, o sistema utiliza `1` para evitar divisão por zero nos cálculos de MTBF e MTTR.

---

## 🏗️ Arquitetura

```
backtest/
├── back/                          # Backend NestJS
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/              # Módulo de autenticação
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── auth.guard.ts
│   │   │   │   └── dto/
│   │   │   ├── reports/           # Módulo de relatórios
│   │   │   │   ├── reports.service.ts
│   │   │   │   ├── reports.controller.ts
│   │   │   │   └── dto/
│   │   │   └── user/              # Módulo de usuários
│   │   │       └── user.service.ts
│   │   ├── database/
│   │   │   └── prisma.service.ts  # Serviço Prisma
│   │   ├── config/
│   │   │   └── env.schema.ts      # Validação de variáveis de ambiente
│   │   ├── interceptors/
│   │   │   └── response.interceptor.ts
│   │   └── main.ts                # Bootstrap da aplicação
│   ├── prisma/
│   │   └── schema.prisma          # Schema do banco de dados
│   └── test/                      # Testes E2E
│
└── front/                         # Frontend Next.js
    ├── src/
    │   ├── app/                   # App Router (Next.js 14)
    │   │   ├── layout.tsx
    │   │   ├── page.tsx           # Página principal
    │   │   └── login/
    │   │       └── page.tsx       # Página de login
    │   ├── components/
    │   │   ├── header.tsx          # Cabeçalho da aplicação
    │   │   ├── table-performance.tsx # Tabela de indicadores
    │   │   ├── protected-route.tsx # Proteção de rotas
    │   │   └── ui/                 # Componentes base (shadcn/ui)
    │   └── lib/
    │       ├── api.ts              # Cliente Axios configurado
    │       ├── auth.ts             # Utilitários de autenticação
    │       ├── excel-export.ts     # Exportação para Excel
    │       ├── error-translations.ts # Tradução de erros
    │       └── utils.ts            # Funções utilitárias
    └── public/                     # Assets estáticos
```

---

## 🚀 Instalação

### Pré-requisitos

- **Node.js** >= 18.x
- **npm** >= 9.x ou **yarn**
- **MySQL/MariaDB** (ou acesso a banco remoto)
- **Git**

### Passo a Passo

1. **Clone o repositório**
```bash
git clone <repository-url>
cd backtest
```

2. **Configure o Backend**
```bash
cd back
npm install

# Configure as variáveis de ambiente
cp .env.example .env  # Se existir, ou crie um arquivo .env
```

Edite o arquivo `.env` com suas configurações:
```env
DATABASE_URL="mysql://user:password@host:port/database"
JWT_SECRET="your-secret-key"
PORT=4200
VERSION=1
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

```bash
# Gere o Prisma Client
npx prisma generate

# Execute as migrações (se necessário)
npx prisma migrate dev
```

3. **Configure o Frontend**
```bash
cd ../front
npm install

# Configure as variáveis de ambiente (opcional)
cp .env.example .env.local  # Se existir
```

Edite o arquivo `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4200/v1
```

---

## 💻 Uso

### Desenvolvimento

**Terminal 1 - Backend:**
```bash
cd back
npm run start:dev
```
Backend rodando em: `http://localhost:4200`

**Terminal 2 - Frontend:**
```bash
cd front
npm run dev
```
Frontend rodando em: `http://localhost:3000`

### Produção

**Backend:**
```bash
cd back
npm run build
npm run start:prod
```

**Frontend:**
```bash
cd front
npm run build
npm start
```

---

## 📡 API

### Base URL
```
http://localhost:4200/v1
```

### Autenticação

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Resposta:**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Uso do Token
Inclua o token no header de requisições protegidas:
```http
Authorization: Bearer <access_token>
```

### Relatórios

#### Obter Indicadores de Performance
```http
GET /maintenance/reports/performance-indicator?startDate=2024-01-01&endDate=2024-01-31&typeMaintenance=1,2
Authorization: Bearer <token>
```

**Query Parameters:**
| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `startDate` | string (YYYY-MM-DD) | Não | Data inicial (default: 30 dias atrás) |
| `endDate` | string (YYYY-MM-DD) | Não | Data final (default: hoje) |
| `typeMaintenance` | string[] | Não | IDs dos tipos de manutenção (ex: "1,2,3") |

**Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "Familia": "COMPRESSORES",
      "DF": 85.50,
      "MTBF": 120.5,
      "MTTR": 4.2,
      "Paradas": 15,
      "tempo_prev": 1800,
      "tempo_corretiva": 63
    },
    {
      "Familia": "BOMBAS",
      "DF": 92.30,
      "MTBF": 200.8,
      "MTTR": 3.1,
      "Paradas": 8,
      "tempo_prev": 2000,
      "tempo_corretiva": 154
    }
  ]
}
```

---

## 🧪 Testes

### Backend

```bash
cd back

# Executar todos os testes
npm test

# Modo watch (reexecuta ao salvar)
npm run test:watch

# Com cobertura de código
npm run test:cov

# Testes E2E
npm run test:e2e
```

**Cobertura atual:** ~80% do código

### Frontend

```bash
cd front

# Executar todos os testes
npm test

# Modo watch
npm run test:watch

# Com cobertura
npm run test:coverage
```

**Cobertura atual:** ~66% do código

---

## 🗄️ Banco de Dados

### Tabelas Principais

O sistema utiliza as seguintes tabelas do banco de dados:

1. **`sofman_prospect_escala_trabalho`** - Escala de trabalho programada
   - Define horários de funcionamento previstos dos equipamentos

2. **`sofman_apontamento_paradas`** - Registro de paradas
   - Armazena início e fim de paradas de manutenção

3. **`controle_de_ordens_de_servico`** - Ordens de serviço
   - Gerencia ordens de manutenção e seus tipos

4. **`cadastro_de_equipamentos`** - Cadastro de equipamentos
   - Informações dos equipamentos industriais

5. **`cadastro_de_familias_de_equipamento`** - Famílias de equipamentos
   - Agrupamento de equipamentos por família

### Schema Prisma

O schema está localizado em `back/prisma/schema.prisma`. Para visualizar o banco:

```bash
cd back
npx prisma studio
```

---

## 🔒 Segurança

- ✅ **JWT Authentication** - Tokens seguros com expiração
- ✅ **Rate Limiting** - Proteção contra DDoS e abuso
- ✅ **Helmet** - Headers de segurança HTTP
- ✅ **CORS** - Configuração de origem cruzada
- ✅ **Input Validation** - Validação rigorosa com Zod
- ✅ **SQL Injection Protection** - Prisma com prepared statements
- ✅ **Environment Variables** - Credenciais em variáveis de ambiente

---

## 📈 Performance

- **Backend:** Consultas SQL otimizadas com CTEs (Common Table Expressions)
- **Frontend:** Lazy loading, code splitting automático do Next.js
- **Caching:** Estratégias de cache implementadas
- **Pagination:** Paginação no frontend para grandes volumes de dados

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Código

- **TypeScript strict mode** habilitado
- **ESLint** e **Prettier** configurados
- **Conventional Commits** recomendado
- **Testes** obrigatórios para novas features

---

## 📝 Licença

Este projeto foi desenvolvido para fins de teste técnico e demonstração.

---

## 👨‍💻 Autor

Desenvolvido com ❤️ usando NestJS e Next.js

---

## 📚 Documentação Adicional

- [Documentação do Backend](./back/README.md)
- [Documentação do Frontend](./front/README.md)
- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)

---

## 🐛 Troubleshooting

### Backend não inicia
- Verifique se as variáveis de ambiente estão configuradas
- Confirme a conexão com o banco de dados
- Execute `npx prisma generate` novamente

### Frontend não conecta ao backend
- Verifique se `NEXT_PUBLIC_API_URL` está correto
- Confirme que o backend está rodando
- Verifique CORS no backend

### Erros de autenticação
- Verifique se o token JWT está sendo enviado
- Confirme que `JWT_SECRET` está configurado
- Verifique a expiração do token

---

<div align="center">

**⭐ Se este projeto foi útil, considere dar uma estrela! ⭐**

</div>

