-- CreateTable
CREATE TABLE "FleetAsset" (
    "id" TEXT NOT NULL,
    "vehicleId" TEXT NOT NULL,
    "meterId" TEXT NOT NULL,

    CONSTRAINT "FleetAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VehicleLive" (
    "vehicleId" TEXT NOT NULL,
    "soc" DOUBLE PRECISION NOT NULL,
    "kwhDeliveredDc" DOUBLE PRECISION NOT NULL,
    "batteryTemp" DOUBLE PRECISION NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VehicleLive_pkey" PRIMARY KEY ("vehicleId")
);

-- CreateTable
CREATE TABLE "MeterLive" (
    "meterId" TEXT NOT NULL,
    "kwhConsumedAc" DOUBLE PRECISION NOT NULL,
    "voltage" DOUBLE PRECISION NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MeterLive_pkey" PRIMARY KEY ("meterId")
);

-- CreateTable
CREATE TABLE "VehicleTelemetry" (
    "id" BIGSERIAL NOT NULL,
    "vehicleId" TEXT NOT NULL,
    "soc" DOUBLE PRECISION NOT NULL,
    "kwhDeliveredDc" DOUBLE PRECISION NOT NULL,
    "batteryTemp" DOUBLE PRECISION NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VehicleTelemetry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MeterTelemetry" (
    "id" BIGSERIAL NOT NULL,
    "meterId" TEXT NOT NULL,
    "kwhConsumedAc" DOUBLE PRECISION NOT NULL,
    "voltage" DOUBLE PRECISION NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MeterTelemetry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FleetAsset_vehicleId_key" ON "FleetAsset"("vehicleId");

-- CreateIndex
CREATE UNIQUE INDEX "FleetAsset_meterId_key" ON "FleetAsset"("meterId");

-- CreateIndex
CREATE INDEX "VehicleTelemetry_vehicleId_timestamp_idx" ON "VehicleTelemetry"("vehicleId", "timestamp");

-- CreateIndex
CREATE INDEX "MeterTelemetry_meterId_timestamp_idx" ON "MeterTelemetry"("meterId", "timestamp");
