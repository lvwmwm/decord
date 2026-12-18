// Module ID: 16044
// Function ID: 16045
// Name: openShareUserProfileModal
// Dependencies: [9129, 16045, 2127, 5903, 2]
// Exports: closeShareUserProfileModal, openShareUserProfileModal

// Module 16044 (openShareUserProfileModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import showSearchableDestinationListModalDefault from "showSearchableDestinationListModal" /* 9129 */;
import size from "module_2" /* 2 */;

let c3 = "share-user-profile-modal";
const result = size.fileFinishedImporting("modules/user_profile/native/openShareUserProfileModal.tsx");

export const SHARE_USER_PROFILE_MODAL_KEY = "share-user-profile-modal";
export function openShareUserProfileModal(arg0) {
  let initialSelectedDestinations;
  let userId;
  ({ userId, initialSelectedDestinations } = arg0);
  const tmp = showSearchableDestinationListModalDefault;
  tmp(asyncRequire(16045, dependencyMap.paths), { userId, initialSelectedDestinations }, c3);
}
export function closeShareUserProfileModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(c3);
}
