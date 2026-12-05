// Module ID: 13762
// Function ID: 13763
// Name: openConjureShareSheet
// Dependencies: [5616, 13763, 2124, 2]
// Exports: default

// Module 13762 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13763, dependencyMap.paths), "ConjureShareSheet", arg0);
};
