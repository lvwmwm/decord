// Module ID: 14201
// Function ID: 14202
// Name: useIsEligibleForGiftingPostPurchaseStep
// Dependencies: [14202, 2]
// Exports: useIsEligibleForGiftingPostPurchaseStep

// Module 14201 (useIsEligibleForGiftingPostPurchaseStep)
import GiftingPostPurchaseModalExperiment2 from "GiftingPostPurchaseModalExperiment" /* 14202 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useIsEligibleForGiftingPostPurchaseStep.tsx");

export function useIsEligibleForGiftingPostPurchaseStep(trackExposure) {
  let hasOrbsReward;
  let isDMGift;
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
  if (isDMGift) {
    isDMGift = !hasOrbsReward;
  }
  if (isDMGift) {
    isDMGift = !flag2;
  }
  const GiftingPostPurchaseModalExperiment = GiftingPostPurchaseModalExperiment2.GiftingPostPurchaseModalExperiment;
  const useConfig = GiftingPostPurchaseModalExperiment.useConfig;
  if (flag) {
    flag = isDMGift;
  }
  const tmp = useConfig({ location: _location }, { autoTrackExposure: flag }).enabled && isDMGift;
  return tmp;
}
