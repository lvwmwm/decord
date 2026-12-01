// Module ID: 19665
// Function ID: 19666
// Name: useIsInRestrictedHours
// Dependencies: [1388, 8214, 504, 2]
// Exports: default

// Module 19665 (useIsInRestrictedHours)
import get_initialized from "get initialized" /* 504 */;
import UserStore from "UserStore" /* 1388 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8214 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsInRestrictedHours.tsx");

export default function useIsInRestrictedHours() {
  let currentUserInRestrictedHours;
  const items = [UserStore, FamilyCenterStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => currentUserInRestrictedHours.isCurrentUserInRestrictedHours());
};
