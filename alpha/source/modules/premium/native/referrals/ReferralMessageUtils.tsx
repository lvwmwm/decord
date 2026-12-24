// Module ID: 12895
// Function ID: 12896
// Name: ReferralMessageUtils
// Dependencies: [2188, 6221, 2]
// Exports: canOpenPremiumPlanDirectlyForReferralTrial

// Module 12895 (ReferralMessageUtils)
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import UserOfferStore from "UserOfferStore" /* 6221 */;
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
