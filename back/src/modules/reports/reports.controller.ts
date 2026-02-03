import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { PerformanceIndicatorQueryDto } from './dto/GetPerformanceIndicatorQueryDto';
import { AuthGuard } from '../auth/auth.guard';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import type { User } from '../user/user.entity';

@Controller('maintenance/reports')
@UseGuards(AuthGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('performance-indicator')
  getPerformanceIndicator(@AuthenticatedUser() user: User, @Query() query: PerformanceIndicatorQueryDto) {
    return this.reportsService.getPerformanceIndicator(user, query);
  }
}