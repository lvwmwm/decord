// Module ID: 10366
// Function ID: 10367
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5740, 10367, 2126, 2]
// Exports: default

// Module 10366 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10367, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
