// Module ID: 19110
// Function ID: 19111
// Name: showConjurePublishSheet
// Dependencies: [5671, 19111, 2125, 2]
// Exports: default

// Module 19110 (showConjurePublishSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const ConjurePublishSheet = "ConjurePublishSheet";
const result = size.fileFinishedImporting("modules/conjure/publish/native/showConjurePublishSheet.tsx");

export default function showConjurePublishSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(19111, dependencyMap.paths), ConjurePublishSheet, arg0);
};
export const CONJURE_PUBLISH_SHEET_KEY = "ConjurePublishSheet";
