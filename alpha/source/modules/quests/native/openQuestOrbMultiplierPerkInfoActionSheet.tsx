// Module ID: 17059
// Function ID: 17060
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5645, 17060, 2124, 2]
// Exports: default

// Module 17059 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17060, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
