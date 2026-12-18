// Module ID: 10326
// Function ID: 10327
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5671, 10327, 2125, 2]
// Exports: default

// Module 10326 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10327, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
