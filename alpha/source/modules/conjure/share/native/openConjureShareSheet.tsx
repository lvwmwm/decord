// Module ID: 12958
// Function ID: 12959
// Name: openConjureShareSheet
// Dependencies: [5835, 12959, 2128, 2]
// Exports: default

// Module 12958 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12959, dependencyMap.paths), "ConjureShareSheet", arg0);
};
