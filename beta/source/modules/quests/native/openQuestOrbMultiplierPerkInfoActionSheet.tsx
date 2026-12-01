// Module ID: 16773
// Function ID: 16774
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5258, 16774, 2121, 2]
// Exports: default

// Module 16773 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(16774, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
