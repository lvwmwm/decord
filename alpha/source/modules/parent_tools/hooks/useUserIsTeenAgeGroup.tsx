// Module ID: 16854
// Function ID: 16855
// Name: useUserIsTeenAgeGroup
// Dependencies: [8284, 504, 2]
// Exports: default

// Module 16854 (useUserIsTeenAgeGroup)
import get_initialized from "get initialized" /* 504 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8284 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useUserIsTeenAgeGroup.tsx");

export default function useUserIsTeenAgeGroup() {
  let ageGroup;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => ageGroup.getAgeGroup());
  return "teen" === stateFromStores || "unconfirmed" === stateFromStores;
};
