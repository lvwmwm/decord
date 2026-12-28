// Module ID: 12866
// Function ID: 12867
// Name: openConjureShareSheet
// Dependencies: [5834, 12867, 2128, 2]
// Exports: default

// Module 12866 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12867, dependencyMap.paths), "ConjureShareSheet", arg0);
};
