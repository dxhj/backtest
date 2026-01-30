import { Injectable } from '@nestjs/common';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private readonly prismaService: PrismaService) {}
  
  async getPerformanceIndicator(query: PerformanceIndicatorQueryDto) {
    const { startDate, endDate, typeMaintenance } = query;

    const clientId = 405;
    
    const result = await this.prismaService.$queryRawUnsafe(`
      SELECT
          fam.familia AS Familia,
      
          SUM(
              TIMESTAMPDIFF(
                  HOUR,
                  CONCAT(et.data_programada, ' ', et.inicio),
                  CONCAT(et.data_programada, ' ', et.termino)
              )
          ) AS tempo_prev,
      
          SUM(
              TIMESTAMPDIFF(
                  HOUR,
                  ap.data_hora_stop,
                  ap.data_hora_start
              )
          ) AS tempo_corretiva,
      
          COUNT(ap.id) AS Paradas,
      
          ROUND(
              (
                  (SUM(TIMESTAMPDIFF(HOUR, CONCAT(et.data_programada,' ',et.inicio), CONCAT(et.data_programada,' ',et.termino)))
                  - SUM(TIMESTAMPDIFF(HOUR, ap.data_hora_stop, ap.data_hora_start)))
                  /
                  SUM(TIMESTAMPDIFF(HOUR, CONCAT(et.data_programada,' ',et.inicio), CONCAT(et.data_programada,' ',et.termino)))
              ) * 100,
          2) AS DF,
      
          ROUND(
              (
                  (SUM(TIMESTAMPDIFF(HOUR, CONCAT(et.data_programada,' ',et.inicio), CONCAT(et.data_programada,' ',et.termino)))
                  - SUM(TIMESTAMPDIFF(HOUR, ap.data_hora_stop, ap.data_hora_start)))
                  /
                  IF(COUNT(ap.id)=0,1,COUNT(ap.id))
              ),
          2) AS MTBF,
      
          ROUND(
              (
                  SUM(TIMESTAMPDIFF(HOUR, ap.data_hora_stop, ap.data_hora_start))
                  /
                  IF(COUNT(ap.id)=0,1,COUNT(ap.id))
              ),
          2) AS MTTR
      
      FROM cadastro_de_familias_de_equipamento fam
      
      JOIN cadastro_de_equipamentos eq
          ON eq.id_familia = fam.ID
          AND eq.id_cliente = ?
      
      LEFT JOIN sofman_prospect_escala_trabalho et
          ON et.id_equipamento = eq.ID
          AND et.data_programada BETWEEN ? AND ?
      
      LEFT JOIN sofman_apontamento_paradas ap
          ON ap.id_equipamento = eq.ID
          AND ap.data_hora_stop BETWEEN ? AND ?
      
      LEFT JOIN controle_de_ordens_de_servico os
          ON os.ID = ap.id_ordem_servico
          AND os.ID_cliente = ?
          ${typeMaintenance ? `AND os.tipo_manutencao = '${typeMaintenance}'` : ``}
      
      WHERE fam.ID_cliente = ?
      
      GROUP BY fam.familia
      ORDER BY fam.familia;
      `, clientId, startDate, endDate, startDate, endDate, clientId, clientId);

    console.log(result);
    return result;
  }
}



