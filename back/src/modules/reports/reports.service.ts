import { Injectable } from '@nestjs/common';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';
import { Prisma } from 'generated/prisma/client';
import { PrismaService } from 'src/database/prisma.service';
import { User } from '../user/user.entity';

@Injectable()
export class ReportsService {
  constructor(private readonly prismaService: PrismaService) {}
  
  async getPerformanceIndicator(user: User, query: PerformanceIndicatorQueryDto) {
    const { startDate, endDate, typeMaintenance } = query;

    const typeMaintenanceCondition = typeMaintenance.length > 0
      ? Prisma.sql`AND os.tipo_manutencao IN (${Prisma.join(typeMaintenance)})`
      : Prisma.empty;

    const clientId = user.id;

    const performanceIndicatorQuery = Prisma.sql`
    WITH tempo_previsto_tb AS (
      SELECT
        f.id AS familia_id,
        f.familia AS Familia,
        SUM(TIMESTAMPDIFF(HOUR, e.inicio, e.termino)) AS tempo
      FROM sofman_prospect_escala_trabalho e
      INNER JOIN cadastro_de_equipamentos eq ON eq.id = e.id_equipamento
      INNER JOIN cadastro_de_familias_de_equipamento f ON f.id = eq.id_familia
      WHERE e.data_programada BETWEEN ${startDate} AND ${endDate}
        AND eq.id_cliente = ${clientId}
      GROUP BY f.id, f.familia
    ),
    tempo_manutencao_tb AS (
      SELECT
        f.id AS familia_id,
        SUM(TIMESTAMPDIFF(HOUR, p.data_hora_stop, p.data_hora_start)) AS tempo_manutencao,
        COUNT(p.id_ordem_servico) AS Paradas,
        os.tipo_manutencao AS tipo_manutencao
      FROM sofman_apontamento_paradas p
      INNER JOIN controle_de_ordens_de_servico os ON os.id = p.id_ordem_servico
      INNER JOIN cadastro_de_equipamentos eq ON eq.id = p.id_equipamento
      INNER JOIN cadastro_de_familias_de_equipamento f ON f.id = eq.id_familia
      WHERE p.data_hora_stop BETWEEN ${startDate} AND ${endDate}
        AND eq.id_cliente = ${clientId}
        ${typeMaintenanceCondition}
      GROUP BY f.id
    )
    SELECT
      tp.Familia,
      tp.tempo AS tempo_previsto_funcionamento,
    IFNULL(tm.tempo_manutencao, 0) AS tempo_manutencao,
    IFNULL(tm.paradas, 0) AS Paradas,
    tm.tipo_manutencao AS tipo_manutencao,
    ROUND(
      IFNULL(tm.tempo_manutencao, 0) / IF(IFNULL(tm.paradas, 0) = 0, 1, tm.paradas)
      , 2) AS MTTR,
    ROUND(
      (tp.tempo - IFNULL(tm.tempo_manutencao, 0))
      / IF(IFNULL(tm.paradas, 0) = 0, 1, paradas), 
      2) AS MTBF,
    ROUND(
      ((tp.tempo - IFNULL(tm.tempo_manutencao, 0))
        / tp.tempo) * 100, 2) AS DF
    FROM tempo_previsto_tb tp
    LEFT JOIN tempo_manutencao_tb tm ON tp.familia_id = tm.familia_id
  `;

  const result = await this.prismaService.$queryRaw
    <Array<{
      Familia: string;
      tempo_previsto_funcionamento: bigint;
      tempo_manutencao: bigint;
      Paradas: bigint;
      MTTR: number | null;
      MTBF: number | null;
      DF: number;
    }>
  >(performanceIndicatorQuery);

  // Utilizando Familia e Paradas -- não familia and paradas. O porquê, eu não sei exatamente.
  // Pode ser algum response antigo. De qualquer forma, estou seguindo o padrão do teste.
  /*
    {
      "Familia": "COMPRESSORES", <-----
      "DF": 85.50,
      "MTBF": 120.5,
      "MTTR": 4.2,
      "Paradas": 15, <-----
      "tempo_prev": 1800,
      "tempo_corretiva": 63
    },
  */
  return result.map(row => ({
    ...row,
    'Familia': row.Familia,
    tempo_prev: Number(row.tempo_previsto_funcionamento),
    tempo_corretiva: Number(row.tempo_manutencao),
    'Paradas': Number(row.Paradas),
    MTTR: Number(row.MTTR),
    MTBF: Number(row.MTBF),
    DF: Number(row.DF),
  }));
}
}



