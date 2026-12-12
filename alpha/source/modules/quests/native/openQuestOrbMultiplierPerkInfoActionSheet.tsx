// Module ID: 17316
// Function ID: 17317
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5671, 17317, 2125, 2]
// Exports: default

// Module 17316 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17317, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
