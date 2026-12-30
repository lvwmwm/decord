// Module ID: 8807
// Function ID: 8808
// Name: GenericUserOffersExperiment
// Dependencies: [1456, 2]
// Exports: isGenericOffersEnabled

// Module 8807 (GenericUserOffersExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { kind: "user", name: "2026-11-generic-user-offers", defaultConfig: { enabled: true }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/GenericUserOffersExperiment.tsx");

export default apexExperiment;
export function isGenericOffersEnabled(location) {
  const obj = { location };
  return apexExperiment.getConfig(obj).enabled;
}
