// Module ID: 17761
// Function ID: 17762
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5834, 17762, 2128, 2]
// Exports: default

// Module 17761 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17762, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
