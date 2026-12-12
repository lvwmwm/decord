// Module ID: 13914
// Function ID: 13915
// Name: openConjureShareSheet
// Dependencies: [5671, 13915, 2125, 2]
// Exports: default

// Module 13914 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13915, dependencyMap.paths), "ConjureShareSheet", arg0);
};
