// Module ID: 9342
// Function ID: 9343
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5258, 9343, 2121, 2]
// Exports: default

// Module 9342 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(9343, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
