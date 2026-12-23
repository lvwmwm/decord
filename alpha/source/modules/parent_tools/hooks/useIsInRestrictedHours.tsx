// Module ID: 20652
// Function ID: 20653
// Name: useIsInRestrictedHours
// Dependencies: [1392, 8516, 504, 2]
// Exports: default

// Module 20652 (useIsInRestrictedHours)
import get_initialized from "get initialized" /* 504 */;
import UserStore from "UserStore" /* 1392 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8516 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsInRestrictedHours.tsx");

export default function useIsInRestrictedHours() {
  let currentUserInRestrictedHours;
  const items = [UserStore, FamilyCenterStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => currentUserInRestrictedHours.isCurrentUserInRestrictedHours());
};
