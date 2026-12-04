// Module ID: 8625
// Function ID: 8626
// Name: SelfModUtils
// Dependencies: [1389, 2]
// Exports: isCurrentUserTeen

// Module 8625 (SelfModUtils)
import UserStore from "UserStore" /* 1389 */;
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
