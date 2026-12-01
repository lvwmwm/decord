// Module ID: 18579
// Function ID: 18580
// Name: openConjureShareSheet
// Dependencies: [5258, 18580, 2121, 2]
// Exports: default

// Module 18579 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(18580, dependencyMap.paths), "ConjureShareSheet", arg0);
};
