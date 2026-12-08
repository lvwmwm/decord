// Module ID: 10071
// Function ID: 10072
// Name: useActiveDiscountState
// Dependencies: [2184, 504, 8558, 10072, 2]
// Exports: useActiveDiscountState

// Module 10071 (useActiveDiscountState)
import get_initialized from "get initialized" /* 504 */;
import PremiumSubscriptionOfferUtil from "PremiumSubscriptionOfferUtil" /* 8558 */;
import RedeemedDiscountFromApiExperimentDefault from "RedeemedDiscountFromApiExperiment" /* 10072 */;
import SubscriptionStore from "SubscriptionStore" /* 2184 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/hooks/useActiveDiscountState.tsx");

export function useActiveDiscountState() {
  let premiumTypeSubscription;
  let tmpResult4;
  const items = [SubscriptionStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => premiumTypeSubscription.getPremiumTypeSubscription());
  let active_discount_id;
  const obj2 = PremiumSubscriptionOfferUtil;
  const hasDiscountApplied = obj2.useHasDiscountApplied();
  if (stateFromStores != null) {
    const metadata = stateFromStores.metadata;
    if (metadata != null) {
      active_discount_id = metadata.active_discount_id;
    }
  }
  let autoTrackExposure = null != stateFromStores;
  if (autoTrackExposure) {
    const tmpResult = PremiumSubscriptionOfferUtil;
    autoTrackExposure = tmpResult.canUseApiDiscountInfo(stateFromStores);
  }
  const obj4 = RedeemedDiscountFromApiExperimentDefault;
  if (obj4.useConfig({ location: "useActiveDiscountState" }, { autoTrackExposure }).enabled) {
    if (autoTrackExposure) {
      const tmpResult3 = PremiumSubscriptionOfferUtil;
      const discountInfoFromApi = tmpResult3.getDiscountInfoFromApi(stateFromStores);
      return { discountInfo: discountInfoFromApi, showsActiveDiscount: null != discountInfoFromApi };
    }
  }
  const obj5 = { discountInfo: tmpResult4.getDiscountInfo(active_discount_id), showsActiveDiscount: hasDiscountApplied };
  tmpResult4 = PremiumSubscriptionOfferUtil;
  return obj5;
}
