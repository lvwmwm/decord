// Module ID: 5964
// Function ID: 5965
// Name: GiftSubscriptionCodeUtils
// Dependencies: [2]
// Exports: getIsRecurringGiftForAnalytics, isPendingGiftSubscriptionCode, needsGiftSubscriptionAgreement

// Module 5964 (GiftSubscriptionCodeUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/GiftSubscriptionCodeUtils.tsx");

export function isPendingGiftSubscriptionCode(giftCode) {
  return null != giftCode.giftSubscriptionAgreement;
}
export function needsGiftSubscriptionAgreement(isSubscription) {
  return null != isSubscription && isSubscription.isSubscription && undefined === isSubscription.giftSubscriptionAgreement;
}
export function getIsRecurringGiftForAnalytics(giftCode) {
  let isSubscription = giftCode.isSubscription;
  if (isSubscription) {
    let tmp3 = null;
    if (undefined !== giftCode.giftSubscriptionAgreement) {
      tmp3 = null != giftCode.giftSubscriptionAgreement;
    }
    isSubscription = tmp3;
  }
  return isSubscription;
}
