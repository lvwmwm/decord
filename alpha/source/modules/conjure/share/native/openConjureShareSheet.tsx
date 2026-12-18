// Module ID: 12607
// Function ID: 12608
// Name: openConjureShareSheet
// Dependencies: [5764, 12608, 2127, 2]
// Exports: default

// Module 12607 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12608, dependencyMap.paths), "ConjureShareSheet", arg0);
};
