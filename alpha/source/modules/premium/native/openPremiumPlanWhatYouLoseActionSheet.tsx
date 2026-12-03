// Module ID: 10131
// Function ID: 10132
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5581, 10132, 2123, 2]
// Exports: default

// Module 10131 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10132, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
