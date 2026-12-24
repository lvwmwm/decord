// Module ID: 8803
// Function ID: 8804
// Name: PaymentGatewayOfferNamesUtils
// Dependencies: [8804, 8795, 2]
// Exports: getDiscountPaymentGatewayOfferNames, getTrialPaymentGatewayOfferNames, hasPlayStoreOffers

// Module 8803 (PaymentGatewayOfferNamesUtils)
import ProductIds from "ProductIds" /* 8795 */;
import GenericUserOffersAndroidExperiment from "GenericUserOffersAndroidExperiment" /* 8804 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/PaymentGatewayOfferNamesUtils.android.tsx");

export function getTrialPaymentGatewayOfferNames(premiumTrialOfferCandidates) {
  let paymentGatewayOfferNames;
  let isGeneric = premiumTrialOfferCandidates.isGeneric;
  if (isGeneric) {
    const obj = GenericUserOffersAndroidExperiment;
    isGeneric = obj.isGenericOffersAndroidEnabled("PaymentGatewayOfferNames");
  }
  if (isGeneric) {
    paymentGatewayOfferNames = premiumTrialOfferCandidates.paymentGatewayOfferNames;
  } else {
    paymentGatewayOfferNames = ProductIds.TrialIdToProductOfferId[premiumTrialOfferCandidates.trialId];
  }
  return paymentGatewayOfferNames;
}
export function getDiscountPaymentGatewayOfferNames(premiumDiscountOfferCandidates) {
  let paymentGatewayOfferNames;
  let isGeneric = premiumDiscountOfferCandidates.isGeneric;
  if (isGeneric) {
    const obj = GenericUserOffersAndroidExperiment;
    isGeneric = obj.isGenericOffersAndroidEnabled("PaymentGatewayOfferNames");
  }
  if (isGeneric) {
    paymentGatewayOfferNames = premiumDiscountOfferCandidates.paymentGatewayOfferNames;
  } else {
    paymentGatewayOfferNames = ProductIds.DiscountIdToProductOfferId[premiumDiscountOfferCandidates.discountId];
  }
  return paymentGatewayOfferNames;
}
export function hasPlayStoreOffers(discountPaymentGatewayOfferNames, playStoreOfferIds) {
  let obj = discountPaymentGatewayOfferNames;
  const _Object = Object;
  if (discountPaymentGatewayOfferNames == null) {
    obj = {};
  }
  const values2 = values(obj);
  const tmp = values2.length > 0 && values2.every((item) => playStoreOfferIds.has(item));
  return tmp;
}
