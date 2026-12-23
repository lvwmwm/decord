// Module ID: 6216
// Function ID: 6217
// Name: usePremiumTrialOffer
// Dependencies: [6217, 8801, 15656, 8800, 8799, 2]
// Exports: usePremiumTrialOffer

// Module 6216 (usePremiumTrialOffer)
import useAndroidAndLegacyIOSPremiumTrialOfferCandidates from "useAndroidAndLegacyIOSPremiumTrialOfferCandidates" /* 6217 */;
import PaymentGatewayOfferNamesUtils from "PaymentGatewayOfferNamesUtils" /* 8799 */;
import GenericUserOffersAndroidExperimentDefault from "GenericUserOffersAndroidExperiment" /* 8800 */;
import usePlayStoreOfferIds from "usePlayStoreOfferIds" /* 8801 */;
import usePremiumTrialOfferCandidates from "usePremiumTrialOfferCandidates" /* 15656 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumTrialOffer.android.tsx");

export function usePremiumTrialOffer(arg0) {
  let tmp8;
  const obj = useAndroidAndLegacyIOSPremiumTrialOfferCandidates;
  let androidAndLegacyIOSPremiumTrialOfferCandidates = obj.useAndroidAndLegacyIOSPremiumTrialOfferCandidates(arg0);
  const obj2 = usePlayStoreOfferIds;
  const playStoreOfferIds = obj2.usePlayStoreOfferIds();
  const obj3 = usePremiumTrialOfferCandidates;
  const premiumTrialOfferCandidates = obj3.usePremiumTrialOfferCandidates(undefined, undefined, GenericUserOffersAndroidExperimentDefault);
  if (null == premiumTrialOfferCandidates) {
    tmp8 = premiumTrialOfferCandidates;
  } else {
    const hasPlayStoreOffers = PaymentGatewayOfferNamesUtils.hasPlayStoreOffers;
    PaymentGatewayOfferNamesUtils;
    tmp8 = null;
    PaymentGatewayOfferNamesUtils;
  }
  const tmp5Result = GenericUserOffersAndroidExperimentDefault;
  if (tmp5Result.useConfig({ location: "usePremiumTrialOffer.android" }).enabled) {
    androidAndLegacyIOSPremiumTrialOfferCandidates = tmp8;
  }
  return androidAndLegacyIOSPremiumTrialOfferCandidates;
}
