// Module ID: 13771
// Function ID: 13772
// Name: useGiftingPostPurchaseState
// Dependencies: [19, 10337, 13772, 2]
// Exports: useGiftingPostPurchaseState

// Module 13771 (useGiftingPostPurchaseState)
import GiftingPromotionPlanEligibility from "GiftingPromotionPlanEligibility" /* 10337 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp;
const GiftingPostPurchaseModalExperiment2 = tmp(13772);
let closure_3 = [];
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx");

export function useGiftingPostPurchaseState(trackExposure) {
  let hasOrbsReward;
  let isDMGift;
  let prePurchaseGiftingBadgeProgress;
  let selectedRewardSkuIds;
  let flag = trackExposure.trackExposure;
  const _location = trackExposure.location;
  if (flag === undefined) {
    flag = true;
  }
  ({ isDMGift, hasOrbsReward } = trackExposure);
  if (hasOrbsReward === undefined) {
    hasOrbsReward = false;
  }
  let flag2 = trackExposure.isRecurringGift;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ selectedRewardSkuIds, prePurchaseGiftingBadgeProgress } = trackExposure);
  const quantity = trackExposure.quantity;
  selectedRewardSkuIds = undefined;
  isDMGift = undefined;
  let enabled;
  const planId = trackExposure.planId;
  let tmp = require;
  let obj = GiftingPromotionPlanEligibility;
  if (!obj.isPlanEligibleForGiftingPromotion(planId)) {
    selectedRewardSkuIds = closure_3;
  }
  if (isDMGift) {
    isDMGift = !hasOrbsReward;
  }
  if (isDMGift) {
    isDMGift = !flag2;
  }
  if (isDMGift) {
    const tmp3 = null;
    let tmp4 = null != prePurchaseGiftingBadgeProgress || selectedRewardSkuIds.length > 0;
    isDMGift = tmp4;
  }
  const GiftingPostPurchaseModalExperiment = GiftingPostPurchaseModalExperiment2.GiftingPostPurchaseModalExperiment;
  const useConfig = GiftingPostPurchaseModalExperiment.useConfig;
  if (flag) {
    flag = isDMGift;
  }
  enabled = useConfig({ location: _location }, { autoTrackExposure: flag }).enabled;
  const items = [enabled, isDMGift, selectedRewardSkuIds, prePurchaseGiftingBadgeProgress, quantity];
  return react.useMemo(() => {
    let tmp = null;
    if (enabled) {
      tmp = null;
      if (isDMGift) {
        let tmp4 = null;
        if (null != prePurchaseGiftingBadgeProgress) {
          tmp4 = { prePurchaseProgress: tmp3, quantity };
          const obj = { prePurchaseProgress: tmp3, quantity };
        }
        tmp = { badgeProgress: tmp4, claimedRewardSkuIds: selectedRewardSkuIds };
        const obj2 = { badgeProgress: tmp4, claimedRewardSkuIds: selectedRewardSkuIds };
      }
    }
    return tmp;
  }, items);
}
