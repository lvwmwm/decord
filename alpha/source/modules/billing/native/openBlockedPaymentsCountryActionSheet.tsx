// Module ID: 10065
// Function ID: 10066
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5581, 10066, 2123, 2]
// Exports: default

// Module 10065 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10066, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
