// Module ID: 20098
// Function ID: 20099
// Name: TrafficContextHeader
// Dependencies: [20099, 2]
// Exports: getTrafficContextHeaderValue

// Module 20098 (TrafficContextHeader)
import TrafficContextExperiments from "TrafficContextExperiments" /* 20099 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/network/TrafficContextHeader.tsx");

export const TRAFFIC_CONTEXT_HEADER = "X-Discord-TC";
export function getTrafficContextHeaderValue() {
  const TrafficContextTestExperiment = TrafficContextExperiments.TrafficContextTestExperiment;
  let tc = TrafficContextTestExperiment.getConfig({ location: "api_request_tc" }, { autoTrackExposure: false }).tc;
  if (null == tc) {
    const TrafficContextRoutingExperiment = TrafficContextExperiments.TrafficContextRoutingExperiment;
    tc = TrafficContextRoutingExperiment.getConfig({ location: "api_request_tc" }, { autoTrackExposure: false }).tc;
  }
  return tc;
}
