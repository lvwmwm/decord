// Module ID: 13827
// Function ID: 13828
// Name: IarCallReportingExperiment
// Dependencies: [1454, 2]
// Exports: useIsIarCallReportingEnabled

// Module 13827 (IarCallReportingExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-call-live-reporting-v1", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/in_app_reports/IarCallReportingExperiment.tsx");

export default apexExperiment;
export function useIsIarCallReportingEnabled(location, stateFromStores) {
  let flag = stateFromStores;
  if (stateFromStores === undefined) {
    flag = true;
  }
  const obj = { location };
  if (flag) {
    flag = apexExperiment.useConfig(obj, { autoTrackExposure: flag }).enabled;
  }
  return flag;
}
