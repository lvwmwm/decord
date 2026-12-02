// Module ID: 9362
// Function ID: 9363
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5315, 9363, 2121, 2]
// Exports: default

// Module 9362 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(9363, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
