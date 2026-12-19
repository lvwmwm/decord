// Module ID: 17624
// Function ID: 17625
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5736, 17625, 2127, 2]
// Exports: default

// Module 17624 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17625, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
