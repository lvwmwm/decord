// Module ID: 10287
// Function ID: 10288
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5671, 10288, 2125, 2]
// Exports: default

// Module 10287 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10288, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
