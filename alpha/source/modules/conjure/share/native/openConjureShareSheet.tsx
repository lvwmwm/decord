// Module ID: 12577
// Function ID: 12578
// Name: openConjureShareSheet
// Dependencies: [5755, 12578, 2127, 2]
// Exports: default

// Module 12577 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12578, dependencyMap.paths), "ConjureShareSheet", arg0);
};
