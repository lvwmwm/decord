// Module ID: 18635
// Function ID: 18636
// Name: openConjureShareSheet
// Dependencies: [5315, 18636, 2121, 2]
// Exports: default

// Module 18635 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(18636, dependencyMap.paths), "ConjureShareSheet", arg0);
};
