// Module ID: 1245
// Function ID: 1246
// Name: TelemetryRingLifecycle
// Dependencies: [2, 1246, 2124, 15576, 15577, 2125, 2128]

// Module 1245 (TelemetryRingLifecycle)
import telemetry_ring_TelemetryRingLifecycleDefault from "telemetry_ring/TelemetryRingLifecycle" /* 1246 */;
import ZoomedInTelemetryDefault from "ZoomedInTelemetry" /* 2124 */;
import ZoomedInAnalyticsExperiment from "ZoomedInAnalyticsExperiment" /* 2125 */;
import TelemetryRingNative from "TelemetryRingNative" /* 2128 */;
import SentryTelemetryDefault from "SentryTelemetry" /* 15576 */;
import NormalTelemetryDefault from "NormalTelemetry" /* 15577 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/telemetry_ring/native/index.tsx");

export const TelemetryRingLifecycle = telemetry_ring_TelemetryRingLifecycleDefault;
export const ZoomedInTelemetry = ZoomedInTelemetryDefault;
export const SentryTelemetry = SentryTelemetryDefault;
export const NormalTelemetry = NormalTelemetryDefault;
export const isZoomedExperimentEnabled = ZoomedInAnalyticsExperiment.isZoomedExperimentEnabled;
export const TelemetryChannel = TelemetryRingNative.TelemetryChannel;
