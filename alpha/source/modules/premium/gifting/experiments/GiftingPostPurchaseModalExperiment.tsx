// Module ID: 14202
// Function ID: 14203
// Name: GiftingPostPurchaseModalExperiment
// Dependencies: [1455, 2]

// Module 14202 (GiftingPostPurchaseModalExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { name: "2026-11-gifting-post-purchase-modal", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/gifting/experiments/GiftingPostPurchaseModalExperiment.tsx");

export const GiftingPostPurchaseModalExperiment = apexExperiment;
