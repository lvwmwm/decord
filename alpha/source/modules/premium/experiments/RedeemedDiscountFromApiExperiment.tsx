// Module ID: 10217
// Function ID: 10218
// Name: RedeemedDiscountFromApiExperiment
// Dependencies: [1455, 2]

// Module 10217 (RedeemedDiscountFromApiExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-11-redeemed-discount-from-api", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/RedeemedDiscountFromApiExperiment.tsx");

export default apexExperiment;
