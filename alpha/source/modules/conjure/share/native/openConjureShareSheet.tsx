// Module ID: 12940
// Function ID: 12941
// Name: openConjureShareSheet
// Dependencies: [5835, 12941, 2128, 2]
// Exports: default

// Module 12940 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12941, dependencyMap.paths), "ConjureShareSheet", arg0);
};
