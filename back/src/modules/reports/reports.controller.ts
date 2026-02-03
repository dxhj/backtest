import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('maintenance/reports')
@UseGuards(AuthGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('performance-indicator')
  getPerformanceIndicator(@Query() query: PerformanceIndicatorQueryDto) {
    return this.reportsService.getPerformanceIndicator(query);
  }
}