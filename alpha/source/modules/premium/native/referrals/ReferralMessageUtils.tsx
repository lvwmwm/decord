// Module ID: 12770
// Function ID: 12771
// Name: ReferralMessageUtils
// Dependencies: [2187, 6123, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12770 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2187 */;
import UserOfferStore from "UserOfferStore" /* 6123 */;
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
