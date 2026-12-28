// Module ID: 8855
// Function ID: 8856
// Name: SelfModUtils
// Dependencies: [1392, 2]
// Exports: isCurrentUserTeen

// Module 8855 (SelfModUtils)
import UserStore from "UserStore" /* 1392 */;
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
