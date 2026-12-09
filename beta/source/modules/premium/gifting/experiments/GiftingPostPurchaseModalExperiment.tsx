// Module ID: 13880
// Function ID: 13881
// Name: GiftingPostPurchaseModalExperiment
// Dependencies: [1454, 2]

// Module 13880 (GiftingPostPurchaseModalExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { name: "2026-11-gifting-post-purchase-modal", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/gifting/experiments/GiftingPostPurchaseModalExperiment.tsx");

export const GiftingPostPurchaseModalExperiment = apexExperiment;
