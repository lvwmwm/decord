// Module ID: 10076
// Function ID: 10077
// Name: EclairExperiment
// Dependencies: [1455, 2]
// Exports: getIsEclairEnabled

// Module 10076 (EclairExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-eclair", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/EclairExperiment.tsx");

export const EclairExperiment = apexExperiment;
export function getIsEclairEnabled(PremiumUpsellAlert) {
  const obj = { location: PremiumUpsellAlert };
  return apexExperiment.getConfig(obj).enabled;
}
