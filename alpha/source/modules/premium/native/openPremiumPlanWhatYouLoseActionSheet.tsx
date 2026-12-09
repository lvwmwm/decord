// Module ID: 10274
// Function ID: 10275
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5634, 10275, 2125, 2]
// Exports: default

// Module 10274 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10275, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
