// Module ID: 10406
// Function ID: 10407
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5736, 10407, 2127, 2]
// Exports: default

// Module 10406 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10407, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
