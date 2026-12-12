// Module ID: 15963
// Function ID: 15964
// Name: ProfileWidgetReadStateExperiment
// Dependencies: [1248, 1389, 1453, 504, 2]
// Exports: ProfileWidgetReadStateExposure, useProfileWidgetReadStateConfigPeek

// Module 15963 (ProfileWidgetReadStateExperiment)
import get_initialized from "get initialized" /* 504 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import UserStore from "UserStore" /* 1389 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

function getProfileWidgetReadStateConfigPeek() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (null == id) {
    return null;
  } else {
    const assignment = ApexExperimentStore.getAssignment("user", id, apexExperiment.definition.name);
    let variantId;
    if (assignment != null) {
      variantId = assignment.variantId;
    }
    let tmp7 = null;
    if (null != variantId) {
      tmp7 = null;
      if (!assignment.useAsEligibility) {
        let tmp9 = obj2[assignment.variantId];
        if (tmp9 == null) {
          tmp9 = null;
        }
        tmp7 = tmp9;
      }
    }
    return tmp7;
  }
}
let obj = { enabled: false };
const obj2 = { 0: obj, 1: { enabled: true } };
const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-12-profile-widget-read-state", kind: "user", defaultConfig: obj, variations: obj2 });
const result = size.fileFinishedImporting("modules/user_profile/experiments/ProfileWidgetReadStateExperiment.tsx");

export default apexExperiment;
export { getProfileWidgetReadStateConfigPeek };
export function useProfileWidgetReadStateConfigPeek() {
  const items = [UserStore, ApexExperimentStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, getProfileWidgetReadStateConfigPeek);
}
export function ProfileWidgetReadStateExposure(location) {
  const obj = { location: location.location };
  const config = apexExperiment.useConfig(obj);
  return null;
}
