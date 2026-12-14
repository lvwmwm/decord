// Module ID: 13920
// Function ID: 13921
// Name: openConjureShareSheet
// Dependencies: [5671, 13921, 2125, 2]
// Exports: default

// Module 13920 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13921, dependencyMap.paths), "ConjureShareSheet", arg0);
};
