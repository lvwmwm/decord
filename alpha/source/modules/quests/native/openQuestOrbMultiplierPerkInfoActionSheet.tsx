// Module ID: 16995
// Function ID: 16996
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5581, 16996, 2123, 2]
// Exports: default

// Module 16995 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(16996, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
