// Module ID: 17213
// Function ID: 17214
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5634, 17214, 2125, 2]
// Exports: default

// Module 17213 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17214, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
