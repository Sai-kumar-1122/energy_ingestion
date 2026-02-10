import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class IngestionService {
  constructor(private prisma: PrismaService) {}

  async ingest(payload: any) {

    // Detect telemetry type
    if (payload.meterId) {
      return this.handleMeter(payload);
    }

    if (payload.vehicleId) {
      return this.handleVehicle(payload);
    }

    throw new BadRequestException('Unknown telemetry type');
  }

  /*
    METER FLOW
  */
  private async handleMeter(data: any) {

  // HISTORY
  await this.prisma.meterTelemetry.create({
    data: {
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
      timestamp: data.timestamp,
    },
  });

  // LIVE
  await this.prisma.meterLive.upsert({
    where: { meterId: data.meterId },
    update: {
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
    },
    create: {
      meterId: data.meterId,
      kwhConsumedAc: data.kwhConsumedAc,
      voltage: data.voltage,
    },
  });

  return { message: 'Meter telemetry ingested' };
}

  /*
    VEHICLE FLOW
  */
 private async handleVehicle(data: any) {

  // HISTORY
  await this.prisma.vehicleTelemetry.create({
    data: {
      vehicleId: data.vehicleId,
      soc: data.soc,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
      timestamp: data.timestamp,
    },
  });

  // LIVE
  await this.prisma.vehicleLive.upsert({
    where: { vehicleId: data.vehicleId },
    update: {
      soc: data.soc,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
    },
    create: {
      vehicleId: data.vehicleId,
      soc: data.soc,
      kwhDeliveredDc: data.kwhDeliveredDc,
      batteryTemp: data.batteryTemp,
    },
  });

  return { message: 'Vehicle telemetry ingested' };
}

}
