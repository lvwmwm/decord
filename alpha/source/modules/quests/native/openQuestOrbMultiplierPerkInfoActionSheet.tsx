// Module ID: 17864
// Function ID: 17865
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5835, 17865, 2128, 2]
// Exports: default

// Module 17864 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17865, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
