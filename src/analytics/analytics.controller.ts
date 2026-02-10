import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('v1/analytics') // ⭐ FIXED
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get('performance/:vehicleId')
  getPerformance(@Param('vehicleId') vehicleId: string) {
    return this.analyticsService.getPerformance(vehicleId);
  }
}
