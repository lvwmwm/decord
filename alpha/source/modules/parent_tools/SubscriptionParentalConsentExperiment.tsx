// Module ID: 8484
// Function ID: 8485
// Name: SubscriptionParentalConsentExperiment
// Dependencies: [1454, 2]

// Module 8484 (SubscriptionParentalConsentExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-12-family-center-subscription-parental-consent", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/parent_tools/SubscriptionParentalConsentExperiment.tsx");

export default apexExperiment;
