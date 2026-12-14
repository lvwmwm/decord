// Module ID: 16991
// Function ID: 16992
// Name: SubscriptionParentalConsentExperiment
// Dependencies: [1453, 2]

// Module 16991 (SubscriptionParentalConsentExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-12-family-center-subscription-parental-consent", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/parent_tools/SubscriptionParentalConsentExperiment.tsx");

export default apexExperiment;
