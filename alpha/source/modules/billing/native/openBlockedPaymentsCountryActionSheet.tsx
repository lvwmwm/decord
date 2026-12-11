// Module ID: 10280
// Function ID: 10281
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5671, 10281, 2125, 2]
// Exports: default

// Module 10280 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10281, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
