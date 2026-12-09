// Module ID: 10236
// Function ID: 10237
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5634, 10237, 2125, 2]
// Exports: default

// Module 10236 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10237, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
