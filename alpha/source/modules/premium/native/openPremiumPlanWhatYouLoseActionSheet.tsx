// Module ID: 10248
// Function ID: 10249
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5616, 10249, 2124, 2]
// Exports: default

// Module 10248 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10249, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
