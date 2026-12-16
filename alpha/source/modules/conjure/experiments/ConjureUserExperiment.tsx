// Module ID: 5697
// Function ID: 5698
// Name: ConjureUserExperiment
// Dependencies: [1454, 2]
// Exports: isConjureUserEnabled

// Module 5697 (ConjureUserExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-07-vibegrations-user", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/conjure/experiments/ConjureUserExperiment.tsx");

export function isConjureUserEnabled(location, arg1) {
  let obj = arg1;
  const _location = location.location;
  if (arg1 === undefined) {
    obj = {};
  }
  let autoTrackExposure = obj.autoTrackExposure;
  if (autoTrackExposure === undefined) {
    autoTrackExposure = true;
  }
  return config.getConfig({ location: _location }, { autoTrackExposure }).enabled;
}
