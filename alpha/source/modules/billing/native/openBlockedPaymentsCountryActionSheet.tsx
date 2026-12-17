// Module ID: 10376
// Function ID: 10377
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5755, 10377, 2127, 2]
// Exports: default

// Module 10376 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10377, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
