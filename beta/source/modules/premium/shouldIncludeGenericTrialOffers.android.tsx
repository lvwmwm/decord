// Module ID: 15655
// Function ID: 15656
// Name: shouldIncludeGenericTrialOffers
// Dependencies: [8800, 2]
// Exports: shouldIncludeGenericTrialOffers

// Module 15655 (shouldIncludeGenericTrialOffers)
import GenericUserOffersAndroidExperiment from "GenericUserOffersAndroidExperiment" /* 8800 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/shouldIncludeGenericTrialOffers.android.tsx");

export function shouldIncludeGenericTrialOffers() {
  const obj = GenericUserOffersAndroidExperiment;
  return obj.isGenericOffersAndroidEnabled("shouldIncludeGenericTrialOffers.android");
}
