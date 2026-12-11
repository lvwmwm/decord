// Module ID: 17279
// Function ID: 17280
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5671, 17280, 2125, 2]
// Exports: default

// Module 17279 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17280, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
