// Module ID: 13999
// Function ID: 14000
// Name: openConjureShareSheet
// Dependencies: [5740, 14000, 2126, 2]
// Exports: default

// Module 13999 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14000, dependencyMap.paths), "ConjureShareSheet", arg0);
};
