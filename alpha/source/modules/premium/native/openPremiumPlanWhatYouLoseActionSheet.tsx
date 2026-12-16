// Module ID: 10403
// Function ID: 10404
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5740, 10404, 2126, 2]
// Exports: default

// Module 10403 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10404, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
