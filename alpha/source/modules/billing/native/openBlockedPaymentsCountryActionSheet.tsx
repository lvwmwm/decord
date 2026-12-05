// Module ID: 10209
// Function ID: 10210
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5616, 10210, 2124, 2]
// Exports: default

// Module 10209 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10210, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
