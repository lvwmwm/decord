// Module ID: 12208
// Function ID: 12209
// Name: ReferralMessageUtils
// Dependencies: [2183, 6029, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12208 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2183 */;
import UserOfferStore from "UserOfferStore" /* 6029 */;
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
