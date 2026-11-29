// Module ID: 18578
// Function ID: 18579
// Name: openConjureShareSheet
// Dependencies: [5257, 18579, 2120, 2]
// Exports: default

// Module 18578 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2120 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5257 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(18579, dependencyMap.paths), "ConjureShareSheet", arg0);
};
