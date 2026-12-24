// Module ID: 8798
// Function ID: 8799
// Name: usePremiumDiscountOffer
// Dependencies: [1392, 8799, 8801, 8802, 563, 2183, 8804, 8800, 2]
// Exports: usePremiumDiscountOffer

// Module 8798 (usePremiumDiscountOffer)
import useStateFromStores from "useStateFromStores" /* 563 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import PaymentGatewayOfferNamesUtils from "PaymentGatewayOfferNamesUtils" /* 8799 */;
import GenericUserOffersAndroidExperimentDefault from "GenericUserOffersAndroidExperiment" /* 8800 */;
import usePlayStoreOfferIds from "usePlayStoreOfferIds" /* 8801 */;
import useAndroidAndLegacyIOSPremiumDiscountOffer from "useAndroidAndLegacyIOSPremiumDiscountOffer" /* 8802 */;
import usePremiumDiscountOfferCandidates from "usePremiumDiscountOfferCandidates" /* 8804 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumDiscountOffer.android.tsx");

export function usePremiumDiscountOffer() {
  let currentUser;
  let obj = usePlayStoreOfferIds;
  const playStoreOfferIds = obj.usePlayStoreOfferIds();
  const obj2 = useAndroidAndLegacyIOSPremiumDiscountOffer;
  let androidAndLegacyIOSPremiumDiscountOffer = obj2.useAndroidAndLegacyIOSPremiumDiscountOffer();
  const items = [UserStore];
  const obj3 = useStateFromStores;
  const stateFromStores = obj3.useStateFromStores(items, () => {
    const obj = PremiumUtils;
    return obj.isPremium(currentUser.getCurrentUser());
  });
  const obj4 = usePremiumDiscountOfferCandidates;
  const premiumDiscountOfferCandidates = obj4.usePremiumDiscountOfferCandidates(undefined, GenericUserOffersAndroidExperimentDefault);
  let tmp8 = premiumDiscountOfferCandidates;
  if (null != premiumDiscountOfferCandidates) {
    let tmp9 = null;
    if (!stateFromStores) {
      const hasPlayStoreOffers = PaymentGatewayOfferNamesUtils.hasPlayStoreOffers;
      PaymentGatewayOfferNamesUtils;
      let tmp11 = null;
      const tmpResult2 = PaymentGatewayOfferNamesUtils;
      if (hasPlayStoreOffers(tmpResult2.getDiscountPaymentGatewayOfferNames(premiumDiscountOfferCandidates), playStoreOfferIds)) {
        tmp11 = premiumDiscountOfferCandidates;
      }
      tmp9 = tmp11;
    }
    tmp8 = tmp9;
  }
  const tmp6Result = GenericUserOffersAndroidExperimentDefault;
  if (tmp6Result.useConfig({ location: "usePremiumDiscountOffer.android" }).enabled) {
    androidAndLegacyIOSPremiumDiscountOffer = tmp8;
  }
  return androidAndLegacyIOSPremiumDiscountOffer;
}
