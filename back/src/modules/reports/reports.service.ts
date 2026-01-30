import { Injectable } from '@nestjs/common';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';

@Injectable()
export class ReportsService {
  getPerformanceIndicator(query: PerformanceIndicatorQueryDto) {
    const { startDate, endDate, typeMaintenance } = query;

    return {
      startDate,
      endDate,
      typeMaintenance,
      total: 42,
    };
  }
}


