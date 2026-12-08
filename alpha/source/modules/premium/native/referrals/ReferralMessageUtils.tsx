// Module ID: 12306
// Function ID: 12307
// Name: ReferralMessageUtils
// Dependencies: [2184, 6006, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12306 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2184 */;
import UserOfferStore from "UserOfferStore" /* 6006 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/premium/native/referrals/ReferralMessageUtils.tsx");

export function canOpenPremiumPlanDirectlyForReferralTrial() {
  const premiumTypeSubscription = SubscriptionStore.getPremiumTypeSubscription(false);
  let result = SubscriptionStore.hasFetchedSubscriptions();
  const isFetchingOfferResult = UserOfferStore.isFetchingOffer();
  if (result) {
    result = null == premiumTypeSubscription;
  }
  if (result) {
    result = !isFetchingOfferResult;
  }
  return result;
}
