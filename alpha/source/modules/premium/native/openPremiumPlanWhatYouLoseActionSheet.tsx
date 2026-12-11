// Module ID: 10310
// Function ID: 10311
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5668, 10311, 2125, 2]
// Exports: default

// Module 10310 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10311, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
