// Module ID: 17784
// Function ID: 17785
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5835, 17785, 2128, 2]
// Exports: default

// Module 17784 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17785, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
