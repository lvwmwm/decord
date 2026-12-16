// Module ID: 12550
// Function ID: 12551
// Name: ReferralMessageUtils
// Dependencies: [2186, 6127, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12550 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2186 */;
import UserOfferStore from "UserOfferStore" /* 6127 */;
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
