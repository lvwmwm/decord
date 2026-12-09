// Module ID: 12296
// Function ID: 12297
// Name: ReferralMessageUtils
// Dependencies: [2184, 6003, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12296 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2184 */;
import UserOfferStore from "UserOfferStore" /* 6003 */;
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
