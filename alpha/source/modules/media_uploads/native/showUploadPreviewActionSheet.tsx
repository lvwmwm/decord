// Module ID: 11400
// Function ID: 11401
// Name: showUploadPreviewActionSheet
// Dependencies: [5620, 11401, 2124, 2]
// Exports: default

// Module 11400 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11401, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
