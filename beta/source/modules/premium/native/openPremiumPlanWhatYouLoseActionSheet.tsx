// Module ID: 10253
// Function ID: 10254
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5619, 10254, 2124, 2]
// Exports: default

// Module 10253 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10254, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
