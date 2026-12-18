// Module ID: 20565
// Function ID: 20566
// Name: useIsInRestrictedHours
// Dependencies: [1391, 8444, 504, 2]
// Exports: default

// Module 20565 (useIsInRestrictedHours)
import get_initialized from "get initialized" /* 504 */;
import UserStore from "UserStore" /* 1391 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8444 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsInRestrictedHours.tsx");

export default function useIsInRestrictedHours() {
  let currentUserInRestrictedHours;
  const items = [UserStore, FamilyCenterStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => currentUserInRestrictedHours.isCurrentUserInRestrictedHours());
};
