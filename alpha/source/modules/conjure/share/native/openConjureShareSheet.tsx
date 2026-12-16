// Module ID: 14001
// Function ID: 14002
// Name: openConjureShareSheet
// Dependencies: [5740, 14002, 2126, 2]
// Exports: default

// Module 14001 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14002, dependencyMap.paths), "ConjureShareSheet", arg0);
};
