// Module ID: 8136
// Function ID: 8137
// Name: AppStoreAgeSignalReportedEvent
// Dependencies: [1071, 1257, 1380, 2]
// Exports: trackAgeSignalReported

// Module 8136 (AppStoreAgeSignalReportedEvent)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1257 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
let result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeSignalReportedEvent.tsx");

export function trackAgeSignalReported(app_start, submitted, result) {
  let obj2;
  let reason;
  const obj = { platform: obj2.getNativePlatform(), source: app_start, outcome: submitted, server_result: result, skip_reason: reason };
  const track = AnalyticsUtilsDefault.track;
  const APP_STORE_AGE_SIGNAL_REPORTED = AnalyticEvents.APP_STORE_AGE_SIGNAL_REPORTED;
  AnalyticsUtilsDefault;
  result = undefined;
  obj2 = PlatformUtils;
  if (result != null) {
    result = result.result;
  }
  if (result == null) {
    result = null;
  }
  reason = undefined;
  if (result != null) {
    reason = result.reason;
  }
  if (reason == null) {
    reason = null;
  }
  track(APP_STORE_AGE_SIGNAL_REPORTED, obj);
}
