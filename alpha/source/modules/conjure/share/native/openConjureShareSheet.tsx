// Module ID: 13636
// Function ID: 13637
// Name: openConjureShareSheet
// Dependencies: [5581, 13637, 2123, 2]
// Exports: default

// Module 13636 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13637, dependencyMap.paths), "ConjureShareSheet", arg0);
};
