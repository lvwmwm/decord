// Module ID: 11235
// Function ID: 11236
// Name: showUploadPreviewActionSheet
// Dependencies: [5581, 11236, 2123, 2]
// Exports: default

// Module 11235 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11236, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
