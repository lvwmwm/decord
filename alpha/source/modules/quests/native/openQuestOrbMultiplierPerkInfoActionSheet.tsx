// Module ID: 17258
// Function ID: 17259
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5668, 17259, 2125, 2]
// Exports: default

// Module 17258 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17259, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
