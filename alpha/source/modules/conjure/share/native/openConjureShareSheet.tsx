// Module ID: 12854
// Function ID: 12855
// Name: openConjureShareSheet
// Dependencies: [5832, 12855, 2128, 2]
// Exports: default

// Module 12854 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12855, dependencyMap.paths), "ConjureShareSheet", arg0);
};
