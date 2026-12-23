// Module ID: 6218
// Function ID: 6219
// Name: usePremiumTrialOffer
// Dependencies: [6219, 8803, 15658, 8802, 8801, 2]
// Exports: usePremiumTrialOffer

// Module 6218 (usePremiumTrialOffer)
import useAndroidAndLegacyIOSPremiumTrialOfferCandidates from "useAndroidAndLegacyIOSPremiumTrialOfferCandidates" /* 6219 */;
import PaymentGatewayOfferNamesUtils from "PaymentGatewayOfferNamesUtils" /* 8801 */;
import GenericUserOffersAndroidExperimentDefault from "GenericUserOffersAndroidExperiment" /* 8802 */;
import usePlayStoreOfferIds from "usePlayStoreOfferIds" /* 8803 */;
import usePremiumTrialOfferCandidates from "usePremiumTrialOfferCandidates" /* 15658 */;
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
