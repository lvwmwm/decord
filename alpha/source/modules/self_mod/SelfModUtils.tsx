// Module ID: 8749
// Function ID: 8750
// Name: SelfModUtils
// Dependencies: [1390, 2]
// Exports: isCurrentUserTeen

// Module 8749 (SelfModUtils)
import UserStore from "UserStore" /* 1390 */;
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
