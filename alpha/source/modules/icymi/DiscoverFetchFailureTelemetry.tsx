// Module ID: 9107
// Function ID: 9108
// Name: DiscoverFetchFailureTelemetry
// Dependencies: [9105, 6091, 6096, 2]
// Exports: reportDiscoverFetchFailure

// Module 9107 (DiscoverFetchFailureTelemetry)
import MonitoringAgentDefault from "MonitoringAgent" /* 6091 */;
import MetricEvents from "MetricEvents" /* 6096 */;
import DiscoverFetchFailureReason from "DiscoverFetchFailureReason" /* 9105 */;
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
