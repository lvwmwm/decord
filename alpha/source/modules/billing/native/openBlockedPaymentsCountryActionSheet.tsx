// Module ID: 10484
// Function ID: 10485
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5834, 10485, 2128, 2]
// Exports: default

// Module 10484 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10485, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
