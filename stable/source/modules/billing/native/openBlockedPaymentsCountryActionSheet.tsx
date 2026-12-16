// Module ID: 10214
// Function ID: 10215
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5619, 10215, 2124, 2]
// Exports: default

// Module 10214 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10215, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
