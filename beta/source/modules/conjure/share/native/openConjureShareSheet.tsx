// Module ID: 13806
// Function ID: 13807
// Name: openConjureShareSheet
// Dependencies: [5617, 13807, 2124, 2]
// Exports: default

// Module 13806 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13807, dependencyMap.paths), "ConjureShareSheet", arg0);
};
