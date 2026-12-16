// Module ID: 16747
// Function ID: 16748
// Name: openPremiumTryItOutModal
// Dependencies: [1390, 8866, 8981, 5878, 16748, 2126, 2]
// Exports: openPremiumTryItOutModal

// Module 16747 (openPremiumTryItOutModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import Constants from "Constants" /* 8866 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8981 */;
import UserStore from "UserStore" /* 1390 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2126);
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
  obj2.pushLazy(asyncRequire(16748, tmp2.paths), obj3, undefined, { presentation: "fullScreenModal", fullScreenGestureEnabled: true });
}
