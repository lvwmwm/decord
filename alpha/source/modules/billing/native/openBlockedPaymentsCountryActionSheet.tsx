// Module ID: 10271
// Function ID: 10272
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5668, 10272, 2125, 2]
// Exports: default

// Module 10271 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10272, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
