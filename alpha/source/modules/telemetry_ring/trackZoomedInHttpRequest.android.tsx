// Module ID: 20464
// Function ID: 20465
// Name: trackZoomedInHttpRequest
// Dependencies: [1071, 2130, 2]
// Exports: default

// Module 20464 (trackZoomedInHttpRequest)
import Constants from "Constants" /* 1071 */;
import ZoomedInTelemetryDefault from "ZoomedInTelemetry" /* 2130 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/telemetry_ring/trackZoomedInHttpRequest.android.tsx");

export default function trackZoomedInHttpRequest(arg0) {
  try {
    const obj = { source: "zoomed_in" };
    const append = ZoomedInTelemetryDefault.append;
    const HTTP_REQUEST = AnalyticEvents.HTTP_REQUEST;
    ZoomedInTelemetryDefault;
    const merged = Object.assign(arg0);
    append(HTTP_REQUEST, obj);
  } catch (err) {
  }
};
