// Module ID: 10522
// Function ID: 10523
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5834, 10523, 2128, 2]
// Exports: default

// Module 10522 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10523, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
