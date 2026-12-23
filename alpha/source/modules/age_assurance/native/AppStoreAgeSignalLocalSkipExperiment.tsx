// Module ID: 8399
// Function ID: 8400
// Name: AppStoreAgeSignalLocalSkipExperiment
// Dependencies: [1456, 2]
// Exports: isAppStoreAgeSignalLocalSkipEnabled

// Module 8399 (AppStoreAgeSignalLocalSkipExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { kind: "user", name: "2026-12-app-store-age-signal-local-skip", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeSignalLocalSkipExperiment.tsx");

export function isAppStoreAgeSignalLocalSkipEnabled(location) {
  const obj = { location };
  return config.getConfig(obj).enabled;
}
