// Module ID: 10433
// Function ID: 10434
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5764, 10434, 2127, 2]
// Exports: default

// Module 10433 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10434, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
