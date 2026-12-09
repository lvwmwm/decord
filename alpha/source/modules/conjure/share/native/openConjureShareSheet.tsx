// Module ID: 13840
// Function ID: 13841
// Name: openConjureShareSheet
// Dependencies: [5634, 13841, 2125, 2]
// Exports: default

// Module 13840 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13841, dependencyMap.paths), "ConjureShareSheet", arg0);
};
