// Module ID: 8746
// Function ID: 8747
// Name: SelfModUtils
// Dependencies: [1391, 2]
// Exports: isCurrentUserTeen

// Module 8746 (SelfModUtils)
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/SelfModUtils.tsx");

export function isCurrentUserTeen() {
  const currentUser = UserStore.getCurrentUser();
  let nsfwAllowed;
  if (currentUser != null) {
    nsfwAllowed = currentUser.nsfwAllowed;
  }
  return false === nsfwAllowed;
}
