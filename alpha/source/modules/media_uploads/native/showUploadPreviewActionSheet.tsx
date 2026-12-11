// Module ID: 11457
// Function ID: 11458
// Name: showUploadPreviewActionSheet
// Dependencies: [5668, 11458, 2125, 2]
// Exports: default

// Module 11457 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11458, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
