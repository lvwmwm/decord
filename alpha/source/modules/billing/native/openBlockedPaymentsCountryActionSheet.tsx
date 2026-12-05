// Module ID: 10131
// Function ID: 10132
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5645, 10132, 2124, 2]
// Exports: default

// Module 10131 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10132, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
