// Module ID: 12460
// Function ID: 12461
// Name: ReferralMessageUtils
// Dependencies: [2180, 9197, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12460 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2180 */;
import UserOfferStore from "UserOfferStore" /* 9197 */;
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
