// Module ID: 9198
// Function ID: 9199
// Name: DiscoverFetchFailureTelemetry
// Dependencies: [9196, 6162, 6167, 2]
// Exports: reportDiscoverFetchFailure

// Module 9198 (DiscoverFetchFailureTelemetry)
import MonitoringAgentDefault from "MonitoringAgent" /* 6162 */;
import MetricEvents from "MetricEvents" /* 6167 */;
import DiscoverFetchFailureReason from "DiscoverFetchFailureReason" /* 9196 */;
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
