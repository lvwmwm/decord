// Module ID: 13079
// Function ID: 13080
// Name: openConjureShareSheet
// Dependencies: [5835, 13080, 2128, 2]
// Exports: default

// Module 13079 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13080, dependencyMap.paths), "ConjureShareSheet", arg0);
};
