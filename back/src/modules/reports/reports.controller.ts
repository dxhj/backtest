import { Controller, Get, Query } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';

@Controller('maintenance/reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('performance-indicator')
  getPerformanceIndicator(@Query() query: PerformanceIndicatorQueryDto) {
    return this.reportsService.getPerformanceIndicator(query);
  }
}