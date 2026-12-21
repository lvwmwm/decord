// Module ID: 12739
// Function ID: 12740
// Name: openConjureShareSheet
// Dependencies: [5736, 12740, 2127, 2]
// Exports: default

// Module 12739 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12740, dependencyMap.paths), "ConjureShareSheet", arg0);
};
