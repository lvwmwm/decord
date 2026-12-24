// Module ID: 20667
// Function ID: 20668
// Name: useIsInRestrictedHours
// Dependencies: [1392, 8518, 504, 2]
// Exports: default

// Module 20667 (useIsInRestrictedHours)
import get_initialized from "get initialized" /* 504 */;
import UserStore from "UserStore" /* 1392 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8518 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsInRestrictedHours.tsx");

export default function useIsInRestrictedHours() {
  let currentUserInRestrictedHours;
  const items = [UserStore, FamilyCenterStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => currentUserInRestrictedHours.isCurrentUserInRestrictedHours());
};
