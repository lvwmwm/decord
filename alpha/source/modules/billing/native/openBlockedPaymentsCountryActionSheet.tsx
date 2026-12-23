// Module ID: 10482
// Function ID: 10483
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5832, 10483, 2128, 2]
// Exports: default

// Module 10482 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10483, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
