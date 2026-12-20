// Module ID: 13921
// Function ID: 13922
// Name: openConjureShareSheet
// Dependencies: [5671, 13922, 2125, 2]
// Exports: default

// Module 13921 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13922, dependencyMap.paths), "ConjureShareSheet", arg0);
};
