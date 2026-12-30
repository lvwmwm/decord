// Module ID: 8802
// Function ID: 8803
// Name: GenericUserOffersAndroidExperiment
// Dependencies: [1456, 2]
// Exports: isGenericOffersAndroidEnabled

// Module 8802 (GenericUserOffersAndroidExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { kind: "user", name: "2026-11-generic-user-offers-android", defaultConfig: { enabled: true }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/experiments/GenericUserOffersAndroidExperiment.tsx");

export default apexExperiment;
export function isGenericOffersAndroidEnabled(PaymentGatewayOfferNames) {
  const obj = { location: PaymentGatewayOfferNames };
  return apexExperiment.getConfig(obj).enabled;
}
