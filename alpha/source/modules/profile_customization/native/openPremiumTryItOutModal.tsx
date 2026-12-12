// Module ID: 16652
// Function ID: 16653
// Name: openPremiumTryItOutModal
// Dependencies: [1389, 8790, 8905, 5809, 16653, 2125, 2]
// Exports: openPremiumTryItOutModal

// Module 16652 (openPremiumTryItOutModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import Constants from "Constants" /* 8790 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8905 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2125);
const constants = Constants.TrackUserProfileEditActions;
let result = size.fileFinishedImporting("modules/profile_customization/native/openPremiumTryItOutModal.tsx");

export function openPremiumTryItOutModal(avatar) {
  const trackUserProfileEditAction = UserProfileAnalyticsUtils.trackUserProfileEditAction;
  UserProfileAnalyticsUtils;
  const currentUser = UserStore.getCurrentUser();
  let id;
  const tmp2 = dependencyMap;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const obj = { userId: id, action: constants.ENTER_TRY_OUT_PREMIUM_PREVIEW };
  const result = trackUserProfileEditAction(obj);
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialTarget: avatar };
  obj2.pushLazy(asyncRequire(16653, tmp2.paths), obj3, undefined, { presentation: "fullScreenModal", fullScreenGestureEnabled: true });
}
