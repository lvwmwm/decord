// Module ID: 10072
// Function ID: 10073
// Name: RedeemedDiscountFromApiExperiment
// Dependencies: [1454, 2]

// Module 10072 (RedeemedDiscountFromApiExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-11-redeemed-discount-from-api", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/RedeemedDiscountFromApiExperiment.tsx");

export default apexExperiment;
