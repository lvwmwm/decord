// Module ID: 11914
// Function ID: 11915
// Name: showUploadPreviewActionSheet
// Dependencies: [109, 5834, 11915, 2128, 11918, 2]
// Exports: default

// Module 11914 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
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
    obj2.openLazy(asyncRequire(11915, dependencyMap.paths), "UploadPreviewActionSheet", tmp10);
  } else {
    type = type.type;
    const tmp3 = _objectWithoutProperties(type, closure_4);
    const obj = ActionSheetActionCreatorsDefault;
    obj.openLazy(asyncRequire(11918, dependencyMap.paths), "UploadPreviewActionSheet", tmp3);
  }
};
