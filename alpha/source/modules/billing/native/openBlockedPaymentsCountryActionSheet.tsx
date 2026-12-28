// Module ID: 10488
// Function ID: 10489
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5834, 10489, 2128, 2]
// Exports: default

// Module 10488 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10489, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
