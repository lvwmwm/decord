// Module ID: 10405
// Function ID: 10406
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5740, 10406, 2126, 2]
// Exports: default

// Module 10405 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10406, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
