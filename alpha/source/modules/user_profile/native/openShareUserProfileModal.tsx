// Module ID: 15920
// Function ID: 15921
// Name: openShareUserProfileModal
// Dependencies: [9113, 15921, 2127, 5894, 2]
// Exports: closeShareUserProfileModal, openShareUserProfileModal

// Module 15920 (openShareUserProfileModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import showSearchableDestinationListModalDefault from "showSearchableDestinationListModal" /* 9113 */;
import size from "module_2" /* 2 */;

let c3 = "share-user-profile-modal";
const result = size.fileFinishedImporting("modules/user_profile/native/openShareUserProfileModal.tsx");

export const SHARE_USER_PROFILE_MODAL_KEY = "share-user-profile-modal";
export function openShareUserProfileModal(arg0) {
  let initialSelectedDestinations;
  let userId;
  ({ userId, initialSelectedDestinations } = arg0);
  const tmp = showSearchableDestinationListModalDefault;
  tmp(asyncRequire(15921, dependencyMap.paths), { userId, initialSelectedDestinations }, c3);
}
export function closeShareUserProfileModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(c3);
}
