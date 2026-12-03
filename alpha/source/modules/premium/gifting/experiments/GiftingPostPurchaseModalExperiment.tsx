// Module ID: 13705
// Function ID: 13706
// Name: GiftingPostPurchaseModalExperiment
// Dependencies: [1453, 2]

// Module 13705 (GiftingPostPurchaseModalExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { name: "2026-11-gifting-post-purchase-modal", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/gifting/experiments/GiftingPostPurchaseModalExperiment.tsx");

export const GiftingPostPurchaseModalExperiment = apexExperiment;
