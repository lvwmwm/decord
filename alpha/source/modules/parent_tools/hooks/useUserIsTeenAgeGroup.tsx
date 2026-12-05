// Module ID: 16719
// Function ID: 16720
// Name: useUserIsTeenAgeGroup
// Dependencies: [8305, 504, 2]
// Exports: default

// Module 16719 (useUserIsTeenAgeGroup)
import get_initialized from "get initialized" /* 504 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8305 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useUserIsTeenAgeGroup.tsx");

export default function useUserIsTeenAgeGroup() {
  let ageGroup;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => ageGroup.getAgeGroup());
  return "teen" === stateFromStores || "unconfirmed" === stateFromStores;
};
