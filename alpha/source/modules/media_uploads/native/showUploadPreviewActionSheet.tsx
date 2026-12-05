// Module ID: 11353
// Function ID: 11354
// Name: showUploadPreviewActionSheet
// Dependencies: [5616, 11354, 2124, 2]
// Exports: default

// Module 11353 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11354, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
