// Module ID: 10367
// Function ID: 10368
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5736, 10368, 2127, 2]
// Exports: default

// Module 10367 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10368, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
