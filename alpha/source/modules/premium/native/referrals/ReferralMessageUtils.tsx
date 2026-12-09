// Module ID: 12342
// Function ID: 12343
// Name: ReferralMessageUtils
// Dependencies: [2185, 6020, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12342 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import UserOfferStore from "UserOfferStore" /* 6020 */;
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
