// Module ID: 16830
// Function ID: 16831
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5315, 16831, 2121, 2]
// Exports: default

// Module 16830 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(16831, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
