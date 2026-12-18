// Module ID: 8509
// Function ID: 8510
// Name: SubscriptionParentalConsentExperiment
// Dependencies: [1455, 2]

// Module 8509 (SubscriptionParentalConsentExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-12-family-center-subscription-parental-consent", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/parent_tools/SubscriptionParentalConsentExperiment.tsx");

export default apexExperiment;
