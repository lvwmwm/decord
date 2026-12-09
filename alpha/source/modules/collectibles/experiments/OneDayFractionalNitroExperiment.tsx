// Module ID: 9523
// Function ID: 9524
// Name: OneDayFractionalNitroExperiment
// Dependencies: [1453, 9524, 2]
// Exports: useOneDayFractionalNitroEnabled

// Module 9523 (OneDayFractionalNitroExperiment)
import PremiumGroupExperimentDefault from "PremiumGroupExperiment" /* 9524 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-04-one-day-fractional-nitro", kind: "user", defaultConfig: false, variations: { 1: true } });
const result = size.fileFinishedImporting("modules/collectibles/experiments/OneDayFractionalNitroExperiment.tsx");

export default apexExperiment;
export function useOneDayFractionalNitroEnabled(product_card) {
  const obj = { location: product_card };
  const obj2 = { location: product_card };
  const tmp = PremiumGroupExperimentDefault(obj);
  const tmp2 = apexExperiment.useConfig(obj2) && !tmp;
  return tmp2;
}
