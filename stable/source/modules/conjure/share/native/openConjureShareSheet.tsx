// Module ID: 13808
// Function ID: 13809
// Name: openConjureShareSheet
// Dependencies: [5619, 13809, 2124, 2]
// Exports: default

// Module 13808 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13809, dependencyMap.paths), "ConjureShareSheet", arg0);
};
