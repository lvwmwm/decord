// Module ID: 10526
// Function ID: 10527
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5835, 10527, 2128, 2]
// Exports: default

// Module 10526 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10527, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
