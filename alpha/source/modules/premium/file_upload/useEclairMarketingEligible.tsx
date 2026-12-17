// Module ID: 20170
// Function ID: 20171
// Name: useEclairMarketingEligible
// Dependencies: [1391, 504, 20141, 10086, 2]
// Exports: useEclairAnnouncementEligible, useEclairUpsellEligible

// Module 20170 (useEclairMarketingEligible)
import get_initialized from "get initialized" /* 504 */;
import EclairExperiment2 from "EclairExperiment" /* 10086 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

let tmp;
const EclairAnnouncementVariant = tmp(20141);
const f122267 = () => {
  const obj = EclairAnnouncementVariant;
  return obj.getEclairAnnouncementVariant(currentUser.getCurrentUser());
};
const result = size.fileFinishedImporting("modules/premium/file_upload/useEclairMarketingEligible.tsx");

export function useEclairAnnouncementEligible(MainViewTooltipActionSheets) {
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, f122267);
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  const obj2 = { location: MainViewTooltipActionSheets };
  const obj3 = { autoTrackExposure: null != stateFromStores };
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.SUBSCRIBER;
}
export function useEclairUpsellEligible(MainViewTooltipActionSheets) {
  let currentUser;
  let obj = get_initialized;
  const items = [UserStore];
  const stateFromStores = obj.useStateFromStores(items, f122267);
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  const obj2 = { location: MainViewTooltipActionSheets };
  const obj3 = { autoTrackExposure: null != stateFromStores };
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.UPSELL;
}
