// Module ID: 12692
// Function ID: 12693
// Name: openConjureShareSheet
// Dependencies: [5736, 12693, 2127, 2]
// Exports: default

// Module 12692 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12693, dependencyMap.paths), "ConjureShareSheet", arg0);
};
