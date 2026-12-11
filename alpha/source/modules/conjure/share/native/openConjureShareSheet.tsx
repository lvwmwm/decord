// Module ID: 13880
// Function ID: 13881
// Name: openConjureShareSheet
// Dependencies: [5668, 13881, 2125, 2]
// Exports: default

// Module 13880 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13881, dependencyMap.paths), "ConjureShareSheet", arg0);
};
