// Module ID: 15669
// Function ID: 15670
// Name: openShareUserProfileModal
// Dependencies: [8957, 15670, 2124, 5758, 2]
// Exports: closeShareUserProfileModal, openShareUserProfileModal

// Module 15669 (openShareUserProfileModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import showSearchableDestinationListModalDefault from "showSearchableDestinationListModal" /* 8957 */;
import size from "module_2" /* 2 */;

let c3 = "share-user-profile-modal";
const result = size.fileFinishedImporting("modules/user_profile/native/openShareUserProfileModal.tsx");

export const SHARE_USER_PROFILE_MODAL_KEY = "share-user-profile-modal";
export function openShareUserProfileModal(arg0) {
  let initialSelectedDestinations;
  let userId;
  ({ userId, initialSelectedDestinations } = arg0);
  const tmp = showSearchableDestinationListModalDefault;
  tmp(asyncRequire(15670, dependencyMap.paths), { userId, initialSelectedDestinations }, c3);
}
export function closeShareUserProfileModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(c3);
}
