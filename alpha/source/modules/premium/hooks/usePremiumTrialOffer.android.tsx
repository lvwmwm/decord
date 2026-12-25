// Module ID: 6218
// Function ID: 6219
// Name: usePremiumTrialOffer
// Dependencies: [6219, 8805, 15670, 8804, 8803, 2]
// Exports: usePremiumTrialOffer

// Module 6218 (usePremiumTrialOffer)
import useAndroidAndLegacyIOSPremiumTrialOfferCandidates from "useAndroidAndLegacyIOSPremiumTrialOfferCandidates" /* 6219 */;
import PaymentGatewayOfferNamesUtils from "PaymentGatewayOfferNamesUtils" /* 8803 */;
import GenericUserOffersAndroidExperimentDefault from "GenericUserOffersAndroidExperiment" /* 8804 */;
import usePlayStoreOfferIds from "usePlayStoreOfferIds" /* 8805 */;
import usePremiumTrialOfferCandidates from "usePremiumTrialOfferCandidates" /* 15670 */;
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
