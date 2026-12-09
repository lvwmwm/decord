// Module ID: 11419
// Function ID: 11420
// Name: showUploadPreviewActionSheet
// Dependencies: [5634, 11420, 2125, 2]
// Exports: default

// Module 11419 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11420, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
