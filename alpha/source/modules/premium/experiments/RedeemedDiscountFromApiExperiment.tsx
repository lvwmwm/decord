// Module ID: 10064
// Function ID: 10065
// Name: RedeemedDiscountFromApiExperiment
// Dependencies: [1454, 2]

// Module 10064 (RedeemedDiscountFromApiExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-11-redeemed-discount-from-api", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/RedeemedDiscountFromApiExperiment.tsx");

export default apexExperiment;
