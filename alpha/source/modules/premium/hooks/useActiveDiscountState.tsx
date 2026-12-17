// Module ID: 10225
// Function ID: 10226
// Name: useActiveDiscountState
// Dependencies: [2187, 504, 8711, 10226, 2]
// Exports: useActiveDiscountState

// Module 10225 (useActiveDiscountState)
import get_initialized from "get initialized" /* 504 */;
import PremiumSubscriptionOfferUtil from "PremiumSubscriptionOfferUtil" /* 8711 */;
import RedeemedDiscountFromApiExperimentDefault from "RedeemedDiscountFromApiExperiment" /* 10226 */;
import SubscriptionStore from "SubscriptionStore" /* 2187 */;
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
