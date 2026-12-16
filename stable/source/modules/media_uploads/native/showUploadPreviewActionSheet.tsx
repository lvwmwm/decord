// Module ID: 11392
// Function ID: 11393
// Name: showUploadPreviewActionSheet
// Dependencies: [5619, 11393, 2124, 2]
// Exports: default

// Module 11392 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11393, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
