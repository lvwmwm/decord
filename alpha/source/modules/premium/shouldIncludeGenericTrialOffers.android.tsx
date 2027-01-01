// Module ID: 15846
// Function ID: 15847
// Name: shouldIncludeGenericTrialOffers
// Dependencies: [8803, 2]
// Exports: shouldIncludeGenericTrialOffers

// Module 15846 (shouldIncludeGenericTrialOffers)
import GenericUserOffersAndroidExperiment from "GenericUserOffersAndroidExperiment" /* 8803 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/shouldIncludeGenericTrialOffers.android.tsx");

export function shouldIncludeGenericTrialOffers() {
  const obj = GenericUserOffersAndroidExperiment;
  return obj.isGenericOffersAndroidEnabled("shouldIncludeGenericTrialOffers.android");
}
