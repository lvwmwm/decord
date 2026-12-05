// Module ID: 20055
// Function ID: 20056
// Name: useIsInRestrictedHours
// Dependencies: [1389, 8276, 504, 2]
// Exports: default

// Module 20055 (useIsInRestrictedHours)
import get_initialized from "get initialized" /* 504 */;
import UserStore from "UserStore" /* 1389 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8276 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsInRestrictedHours.tsx");

export default function useIsInRestrictedHours() {
  let currentUserInRestrictedHours;
  const items = [UserStore, FamilyCenterStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => currentUserInRestrictedHours.isCurrentUserInRestrictedHours());
};
