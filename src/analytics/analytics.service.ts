import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getPerformance(vehicleId: string) {

    // Get meter linked to vehicle
    const asset = await this.prisma.fleetAsset.findUnique({
      where: { vehicleId },
    });

    if (!asset) {
      throw new NotFoundException('Vehicle not mapped to a meter');
    }

    const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // Aggregate Vehicle telemetry
    const vehicleStats = await this.prisma.vehicleTelemetry.aggregate({
      where: {
        vehicleId,
        timestamp: { gte: last24Hours },
      },
      _sum: {
        kwhDeliveredDc: true,
      },
      _avg: {
        batteryTemp: true,
      },
    });

    // Aggregate Meter telemetry
    const meterStats = await this.prisma.meterTelemetry.aggregate({
      where: {
        meterId: asset.meterId,
        timestamp: { gte: last24Hours },
      },
      _sum: {
        kwhConsumedAc: true,
      },
    });

    const totalDc = vehicleStats._sum.kwhDeliveredDc || 0;
    const totalAc = meterStats._sum.kwhConsumedAc || 0;
    const avgTemp = vehicleStats._avg.batteryTemp || 0;

    const efficiency =
      totalAc === 0 ? 0 : Number(((totalDc / totalAc) * 100).toFixed(2));

    return {
      vehicleId,
      totalAc,
      totalDc,
      efficiency: `${efficiency}%`,
      avgBatteryTemp: avgTemp,
      status: efficiency < 85 ? 'LOW_EFFICIENCY ⚠️' : 'GOOD ✅',
    };
  }
}
