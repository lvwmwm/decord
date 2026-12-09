// Module ID: 6000
// Function ID: 6001
// Name: usePremiumTrialOffer
// Dependencies: [6001, 2]
// Exports: usePremiumTrialOffer

// Module 6000 (usePremiumTrialOffer)
import useAndroidAndLegacyIOSPremiumTrialOfferCandidates from "useAndroidAndLegacyIOSPremiumTrialOfferCandidates" /* 6001 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumTrialOffer.android.tsx");

export function usePremiumTrialOffer(arg0) {
  const obj = useAndroidAndLegacyIOSPremiumTrialOfferCandidates;
  return obj.useAndroidAndLegacyIOSPremiumTrialOfferCandidates(arg0);
}
