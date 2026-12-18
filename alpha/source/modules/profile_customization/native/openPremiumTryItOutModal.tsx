// Module ID: 16908
// Function ID: 16909
// Name: openPremiumTryItOutModal
// Dependencies: [1391, 8891, 9006, 5903, 16909, 2127, 2]
// Exports: openPremiumTryItOutModal

// Module 16908 (openPremiumTryItOutModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import Constants from "Constants" /* 8891 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 9006 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2127);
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
  obj2.pushLazy(asyncRequire(16909, tmp2.paths), obj3, undefined, { presentation: "fullScreenModal", fullScreenGestureEnabled: true });
}
