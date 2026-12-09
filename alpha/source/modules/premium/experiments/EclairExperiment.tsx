// Module ID: 9944
// Function ID: 9945
// Name: EclairExperiment
// Dependencies: [1453, 2]
// Exports: getIsEclairEnabled

// Module 9944 (EclairExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-eclair", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/EclairExperiment.tsx");

export const EclairExperiment = apexExperiment;
export function getIsEclairEnabled(PremiumUpsellUploadDescription) {
  const obj = { location: PremiumUpsellUploadDescription };
  return apexExperiment.getConfig(obj).enabled;
}
