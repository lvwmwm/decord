// Module ID: 20266
// Function ID: 20267
// Name: TrafficContextHeader
// Dependencies: [20267, 2]
// Exports: getTrafficContextHeaderValue

// Module 20266 (TrafficContextHeader)
import TrafficContextTestExperiment2 from "TrafficContextTestExperiment" /* 20267 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/network/TrafficContextHeader.tsx");

export const TRAFFIC_CONTEXT_HEADER = "X-Discord-TC";
export function getTrafficContextHeaderValue() {
  const TrafficContextTestExperiment = TrafficContextTestExperiment2.TrafficContextTestExperiment;
  return TrafficContextTestExperiment.getConfig({ location: "api_request_tc" }, { autoTrackExposure: false }).tc;
}
