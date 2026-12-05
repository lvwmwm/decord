// Module ID: 10198
// Function ID: 10199
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5645, 10199, 2124, 2]
// Exports: default

// Module 10198 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10199, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
