// Module ID: 10074
// Function ID: 10075
// Name: useIsEclairRaisedForViewer
// Dependencies: [1389, 1391, 504, 9928, 2]
// Exports: useIsEclairRaisedForViewer

// Module 10074 (useIsEclairRaisedForViewer)
import get_initialized from "get initialized" /* 504 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let currentUser;

let tmp;
const EclairExperiment2 = tmp(9928);
const PremiumTypes = PremiumConstants.PremiumTypes;
const result = size.fileFinishedImporting("modules/premium/perks_state/useIsEclairRaisedForViewer.tsx");

export function useIsEclairRaisedForViewer(PremiumFeatureUpsell, showEclairUploadLimit) {
  let TIER_2;
  let enabled = showEclairUploadLimit.showEclairUploadLimit;
  const items = [UserStore];
  const obj = get_initialized;
  if (enabled) {
    enabled = !obj.useStateFromStores(items, () => {
      currentUser = currentUser.getCurrentUser();
      let premiumType;
      if (currentUser != null) {
        premiumType = currentUser.premiumType;
      }
      return premiumType === TIER_2.TIER_2;
    });
  }
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  const obj2 = { location: PremiumFeatureUpsell };
  if (enabled) {
    enabled = EclairExperiment.useConfig(obj2, { autoTrackExposure: enabled }).enabled;
  }
  return enabled;
}
