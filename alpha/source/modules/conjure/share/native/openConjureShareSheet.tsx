// Module ID: 12856
// Function ID: 12857
// Name: openConjureShareSheet
// Dependencies: [5834, 12857, 2128, 2]
// Exports: default

// Module 12856 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12857, dependencyMap.paths), "ConjureShareSheet", arg0);
};
