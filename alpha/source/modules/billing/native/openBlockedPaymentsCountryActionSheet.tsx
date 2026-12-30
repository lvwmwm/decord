// Module ID: 10486
// Function ID: 10487
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5835, 10487, 2128, 2]
// Exports: default

// Module 10486 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10487, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
