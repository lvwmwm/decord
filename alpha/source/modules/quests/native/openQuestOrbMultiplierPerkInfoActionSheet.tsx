// Module ID: 17202
// Function ID: 17203
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5620, 17203, 2124, 2]
// Exports: default

// Module 17202 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17203, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
