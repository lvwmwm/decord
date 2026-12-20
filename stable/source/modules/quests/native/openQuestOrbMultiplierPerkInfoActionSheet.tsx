// Module ID: 17323
// Function ID: 17324
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5671, 17324, 2125, 2]
// Exports: default

// Module 17323 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17324, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
