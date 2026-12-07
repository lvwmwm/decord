// Module ID: 17188
// Function ID: 17189
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5617, 17189, 2124, 2]
// Exports: default

// Module 17188 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17189, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
