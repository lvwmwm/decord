// Module ID: 13897
// Function ID: 13898
// Name: openConjureShareSheet
// Dependencies: [5671, 13898, 2125, 2]
// Exports: default

// Module 13897 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13898, dependencyMap.paths), "ConjureShareSheet", arg0);
};
