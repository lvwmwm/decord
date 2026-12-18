// Module ID: 17242
// Function ID: 17243
// Name: useUserIsTeenAgeGroup
// Dependencies: [8444, 504, 2]
// Exports: default

// Module 17242 (useUserIsTeenAgeGroup)
import get_initialized from "get initialized" /* 504 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8444 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useUserIsTeenAgeGroup.tsx");

export default function useUserIsTeenAgeGroup() {
  let ageGroup;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => ageGroup.getAgeGroup());
  return "teen" === stateFromStores || "unconfirmed" === stateFromStores;
};
