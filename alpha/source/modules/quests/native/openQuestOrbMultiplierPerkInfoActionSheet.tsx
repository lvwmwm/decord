// Module ID: 17449
// Function ID: 17450
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5755, 17450, 2127, 2]
// Exports: default

// Module 17449 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17450, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
