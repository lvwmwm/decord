// Module ID: 17567
// Function ID: 17568
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5764, 17568, 2127, 2]
// Exports: default

// Module 17567 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17568, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
