// Module ID: 10251
// Function ID: 10252
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5617, 10252, 2124, 2]
// Exports: default

// Module 10251 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10252, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
