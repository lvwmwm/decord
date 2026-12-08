// Module ID: 10222
// Function ID: 10223
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5620, 10223, 2124, 2]
// Exports: default

// Module 10222 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10223, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
