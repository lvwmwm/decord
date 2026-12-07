// Module ID: 10212
// Function ID: 10213
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5617, 10213, 2124, 2]
// Exports: default

// Module 10212 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10213, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
