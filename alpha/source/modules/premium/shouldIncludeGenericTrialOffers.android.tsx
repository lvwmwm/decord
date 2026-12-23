// Module ID: 15657
// Function ID: 15658
// Name: shouldIncludeGenericTrialOffers
// Dependencies: [8802, 2]
// Exports: shouldIncludeGenericTrialOffers

// Module 15657 (shouldIncludeGenericTrialOffers)
import GenericUserOffersAndroidExperiment from "GenericUserOffersAndroidExperiment" /* 8802 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/shouldIncludeGenericTrialOffers.android.tsx");

export function shouldIncludeGenericTrialOffers() {
  const obj = GenericUserOffersAndroidExperiment;
  return obj.isGenericOffersAndroidEnabled("shouldIncludeGenericTrialOffers.android");
}
