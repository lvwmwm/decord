// Module ID: 10520
// Function ID: 10521
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5832, 10521, 2128, 2]
// Exports: default

// Module 10520 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10521, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
