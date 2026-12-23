// Module ID: 17747
// Function ID: 17748
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5832, 17748, 2128, 2]
// Exports: default

// Module 17747 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17748, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
