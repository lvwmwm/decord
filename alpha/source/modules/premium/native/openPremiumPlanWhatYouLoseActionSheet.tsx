// Module ID: 10261
// Function ID: 10262
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5620, 10262, 2124, 2]
// Exports: default

// Module 10261 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10262, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
