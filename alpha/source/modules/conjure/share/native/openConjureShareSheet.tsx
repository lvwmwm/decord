// Module ID: 13816
// Function ID: 13817
// Name: openConjureShareSheet
// Dependencies: [5620, 13817, 2124, 2]
// Exports: default

// Module 13816 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13817, dependencyMap.paths), "ConjureShareSheet", arg0);
};
