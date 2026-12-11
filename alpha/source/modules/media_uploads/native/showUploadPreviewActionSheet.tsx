// Module ID: 11469
// Function ID: 11470
// Name: showUploadPreviewActionSheet
// Dependencies: [5671, 11470, 2125, 2]
// Exports: default

// Module 11469 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11470, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
