// Module ID: 13881
// Function ID: 13882
// Name: useGiftingPostPurchaseState
// Dependencies: [19, 10423, 2]
// Exports: useGiftingPostPurchaseState

// Module 13881 (useGiftingPostPurchaseState)
import GiftingPromotionPlanEligibility from "GiftingPromotionPlanEligibility" /* 10423 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = [];
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx");

export function useGiftingPostPurchaseState(quantity) {
  let prePurchaseGiftingBadgeProgress;
  let selectedRewardSkuIds;
  ({ selectedRewardSkuIds, prePurchaseGiftingBadgeProgress } = quantity);
  quantity = quantity.quantity;
  selectedRewardSkuIds = undefined;
  const planId = quantity.planId;
  let obj = GiftingPromotionPlanEligibility;
  if (!obj.isPlanEligibleForGiftingPromotion(planId)) {
    selectedRewardSkuIds = closure_3;
  }
  const items = [selectedRewardSkuIds, prePurchaseGiftingBadgeProgress, quantity];
  return react.useMemo(() => {
    let tmp2 = null;
    if (null != prePurchaseGiftingBadgeProgress) {
      tmp2 = { prePurchaseProgress: tmp, quantity };
      const obj = { prePurchaseProgress: tmp, quantity };
    }
    return { badgeProgress: tmp2, claimedRewardSkuIds: selectedRewardSkuIds };
  }, items);
}
