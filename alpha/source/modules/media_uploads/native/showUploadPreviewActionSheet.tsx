// Module ID: 11577
// Function ID: 11578
// Name: showUploadPreviewActionSheet
// Dependencies: [109, 5755, 11578, 2127, 11581, 2]
// Exports: default

// Module 11577 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

let closure_3 = ["type"];
let closure_4 = ["type"];
const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(type) {
  if ("channel" === type.type) {
    const type2 = type.type;
    const tmp10 = _objectWithoutProperties(type, closure_3);
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(11578, dependencyMap.paths), "UploadPreviewActionSheet", tmp10);
  } else {
    type = type.type;
    const tmp3 = _objectWithoutProperties(type, closure_4);
    const obj = ActionSheetActionCreatorsDefault;
    obj.openLazy(asyncRequire(11581, dependencyMap.paths), "UploadPreviewActionSheet", tmp3);
  }
};
