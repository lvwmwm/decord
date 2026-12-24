// Module ID: 10525
// Function ID: 10526
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5834, 10526, 2128, 2]
// Exports: default

// Module 10525 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10526, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
