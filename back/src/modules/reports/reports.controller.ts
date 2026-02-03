import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';
import { AuthenticatedRequest, AuthGuard } from '../auth/auth.guard';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';

@Controller('maintenance/reports')
@UseGuards(AuthGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('performance-indicator')
  getPerformanceIndicator(@AuthenticatedUser() user: AuthenticatedRequest['user'], @Query() query: PerformanceIndicatorQueryDto) {
    return this.reportsService.getPerformanceIndicator(user, query);
  }
}