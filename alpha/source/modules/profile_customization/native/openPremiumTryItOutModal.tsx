// Module ID: 17089
// Function ID: 17090
// Name: openPremiumTryItOutModal
// Dependencies: [1392, 8979, 9094, 5973, 17090, 2128, 2]
// Exports: openPremiumTryItOutModal

// Module 17089 (openPremiumTryItOutModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import Constants from "Constants" /* 8979 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 9094 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2128);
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
  obj2.pushLazy(asyncRequire(17090, tmp2.paths), obj3, undefined, { presentation: "fullScreenModal", fullScreenGestureEnabled: true });
}
