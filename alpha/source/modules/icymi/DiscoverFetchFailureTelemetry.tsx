// Module ID: 9193
// Function ID: 9194
// Name: DiscoverFetchFailureTelemetry
// Dependencies: [9191, 6159, 6164, 2]
// Exports: reportDiscoverFetchFailure

// Module 9193 (DiscoverFetchFailureTelemetry)
import MonitoringAgentDefault from "MonitoringAgent" /* 6159 */;
import MetricEvents from "MetricEvents" /* 6164 */;
import DiscoverFetchFailureReason from "DiscoverFetchFailureReason" /* 9191 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/DiscoverFetchFailureTelemetry.tsx");

export function reportDiscoverFetchFailure(arg0, status) {
  try {
    const _HermesInternal = HermesInternal;
    const items = ["reason:" + arg0];
    const arr2 = items;
    if ("unknown" === arg0) {
      const push = arr2.push;
      const _HermesInternal2 = HermesInternal;
      const obj = DiscoverFetchFailureReason;
      push("error_kind:" + obj.getDiscoverFetchFailureErrorKind(status));
    }
    const obj2 = { name: MetricEvents.MetricEvents.DISCOVER_FETCH_FAILED, tags: items };
    const increment = MonitoringAgentDefault.increment;
    MonitoringAgentDefault;
    increment(obj2);
  } catch (err) {
  }
}
