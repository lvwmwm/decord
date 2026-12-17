// Module ID: 10415
// Function ID: 10416
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5755, 10416, 2127, 2]
// Exports: default

// Module 10415 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10416, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
