// Module ID: 15530
// Function ID: 15531
// Name: openShareUserProfileModal
// Dependencies: [8976, 15531, 2124, 5783, 2]
// Exports: closeShareUserProfileModal, openShareUserProfileModal

// Module 15530 (openShareUserProfileModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import showSearchableDestinationListModalDefault from "showSearchableDestinationListModal" /* 8976 */;
import size from "module_2" /* 2 */;

let c3 = "share-user-profile-modal";
const result = size.fileFinishedImporting("modules/user_profile/native/openShareUserProfileModal.tsx");

export const SHARE_USER_PROFILE_MODAL_KEY = "share-user-profile-modal";
export function openShareUserProfileModal(arg0) {
  let initialSelectedDestinations;
  let userId;
  ({ userId, initialSelectedDestinations } = arg0);
  const tmp = showSearchableDestinationListModalDefault;
  tmp(asyncRequire(15531, dependencyMap.paths), { userId, initialSelectedDestinations }, c3);
}
export function closeShareUserProfileModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(c3);
}
