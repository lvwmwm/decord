// Module ID: 9399
// Function ID: 9400
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5315, 9400, 2121, 2]
// Exports: default

// Module 9399 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(9400, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
