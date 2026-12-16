// Module ID: 17410
// Function ID: 17411
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5740, 17411, 2126, 2]
// Exports: default

// Module 17410 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17411, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
