// Module ID: 13703
// Function ID: 13704
// Name: openConjureShareSheet
// Dependencies: [5645, 13704, 2124, 2]
// Exports: default

// Module 13703 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13704, dependencyMap.paths), "ConjureShareSheet", arg0);
};
