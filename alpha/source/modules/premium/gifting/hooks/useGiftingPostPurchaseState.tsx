// Module ID: 13704
// Function ID: 13705
// Name: useGiftingPostPurchaseState
// Dependencies: [19, 13705, 10269, 2]
// Exports: useGiftingPostPurchaseState

// Module 13704 (useGiftingPostPurchaseState)
import GiftingPromotionPlanEligibility from "GiftingPromotionPlanEligibility" /* 10269 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = [];
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseState.tsx");

export function useGiftingPostPurchaseState(isRecurringGift) {
  let _location;
  let hasOrbsReward;
  let isDMGift;
  let trackExposure;
  ({ location: _location, trackExposure } = isRecurringGift);
  if (trackExposure === undefined) {
    trackExposure = true;
  }
  ({ isDMGift, hasOrbsReward } = isRecurringGift);
  if (hasOrbsReward === undefined) {
    hasOrbsReward = false;
  }
  let flag = isRecurringGift.isRecurringGift;
  if (flag === undefined) {
    flag = false;
  }
  const planId = isRecurringGift.planId;
  const selectedRewardSkuIds = isRecurringGift.selectedRewardSkuIds;
  const prePurchaseGiftingBadgeProgress = isRecurringGift.prePurchaseGiftingBadgeProgress;
  const quantity = isRecurringGift.quantity;
  isDMGift = undefined;
  let enabled;
  if (isDMGift) {
    isDMGift = !hasOrbsReward;
  }
  if (isDMGift) {
    isDMGift = !flag;
  }
  const GiftingPostPurchaseModalExperiment = planId(selectedRewardSkuIds[1]).GiftingPostPurchaseModalExperiment;
  let combined = _location;
  const useConfig = GiftingPostPurchaseModalExperiment.useConfig;
  if (!isDMGift) {
    let tmp2 = globalThis;
    const _HermesInternal = HermesInternal;
    combined = "" + _location + "-DISABLED";
  }
  enabled = useConfig({ location: combined }, { autoTrackExposure: trackExposure }).enabled;
  const items = [enabled, isDMGift, planId, selectedRewardSkuIds, prePurchaseGiftingBadgeProgress, quantity];
  return prePurchaseGiftingBadgeProgress.useMemo(() => {
    const tmp = enabled;
    if (tmp) {
      const tmp2 = isDMGift;
      if (tmp2) {
        let tmp8;
        const obj = GiftingPromotionPlanEligibility;
        const arr = obj.isPlanEligibleForGiftingPromotion(planId) ? selectedRewardSkuIds : closure_3;
        if (null != prePurchaseGiftingBadgeProgress) {
          let tmp9 = null;
          if (null != prePurchaseGiftingBadgeProgress) {
            tmp9 = { prePurchaseProgress: prePurchaseGiftingBadgeProgress, quantity };
            const obj2 = { prePurchaseProgress: prePurchaseGiftingBadgeProgress, quantity };
          }
          tmp8 = { badgeProgress: tmp9, claimedRewardSkuIds: arr };
          const obj3 = { badgeProgress: tmp9, claimedRewardSkuIds: arr };
        } else {
          tmp8 = null;
        }
        return tmp8;
      }
    }
    return null;
  }, items);
}
