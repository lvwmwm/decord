// Module ID: 17322
// Function ID: 17323
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5671, 17323, 2125, 2]
// Exports: default

// Module 17322 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17323, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
