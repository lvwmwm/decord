// Module ID: 10394
// Function ID: 10395
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5764, 10395, 2127, 2]
// Exports: default

// Module 10394 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10395, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
