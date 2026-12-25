// Module ID: 17436
// Function ID: 17437
// Name: useUserIsTeenAgeGroup
// Dependencies: [8518, 504, 2]
// Exports: default

// Module 17436 (useUserIsTeenAgeGroup)
import get_initialized from "get initialized" /* 504 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8518 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useUserIsTeenAgeGroup.tsx");

export default function useUserIsTeenAgeGroup() {
  let ageGroup;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => ageGroup.getAgeGroup());
  return "teen" === stateFromStores || "unconfirmed" === stateFromStores;
};
