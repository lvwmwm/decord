// Module ID: 9922
// Function ID: 9923
// Name: EclairExperiment
// Dependencies: [1454, 2]
// Exports: getIsEclairEnabled

// Module 9922 (EclairExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-eclair", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/EclairExperiment.tsx");

export const EclairExperiment = apexExperiment;
export function getIsEclairEnabled(PremiumUpsellUploadDescription) {
  const obj = { location: PremiumUpsellUploadDescription };
  return apexExperiment.getConfig(obj).enabled;
}
