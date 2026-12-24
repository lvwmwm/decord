// Module ID: 12885
// Function ID: 12886
// Name: ReferralMessageUtils
// Dependencies: [2188, 6219, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12885 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import UserOfferStore from "UserOfferStore" /* 6219 */;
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
