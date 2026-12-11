// Module ID: 8730
// Function ID: 8731
// Name: ACOMExperiments
// Dependencies: [1453, 2]

// Module 8730 (ACOMExperiments)
import ApexExperiment_mod from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
let obj4;
let obj6;
let obj8;
let ApexExperiment = ApexExperiment_mod;
const obj = { name: "2026-06-otp-acom-order", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
ApexExperiment = ApexExperiment_mod;
const obj3 = { name: "2026-06-gift-acom-order", kind: "user", defaultConfig: { enabled: false }, variations: obj4 };
obj4 = { 1: null };
obj4[1] = { enabled: true };
const apexExperiment1 = ApexExperiment.createApexExperiment(obj3);
ApexExperiment = ApexExperiment_mod;
const obj5 = { name: "2026-10-ios-iap-transaction-apply", kind: "user", defaultConfig: { enabled: false }, variations: obj6 };
obj6 = { 1: null };
obj6[1] = { enabled: true };
const apexExperiment2 = ApexExperiment.createApexExperiment(obj5);
ApexExperiment = ApexExperiment_mod;
const obj7 = { name: "2026-10-nitro-gift-acom", kind: "user", defaultConfig: { enabled: false }, variations: obj8 };
obj8 = { 1: null };
obj8[1] = { enabled: true };
const apexExperiment3 = ApexExperiment.createApexExperiment(obj7);
const result = size.fileFinishedImporting("modules/billing/native/ACOMExperiments.tsx");

export const OTPACOMOrderExperiment = apexExperiment;
export const GiftACOMOrderExperiment = apexExperiment1;
export const IAPTransactionApplyExperiment = apexExperiment2;
export const NitroGiftACOMExperiment = apexExperiment3;
