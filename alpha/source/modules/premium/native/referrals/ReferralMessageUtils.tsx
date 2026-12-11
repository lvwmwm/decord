// Module ID: 12402
// Function ID: 12403
// Name: ReferralMessageUtils
// Dependencies: [2185, 6057, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12402 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import UserOfferStore from "UserOfferStore" /* 6057 */;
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
