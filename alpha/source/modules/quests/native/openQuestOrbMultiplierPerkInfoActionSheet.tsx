// Module ID: 17139
// Function ID: 17140
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5616, 17140, 2124, 2]
// Exports: default

// Module 17139 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17140, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
