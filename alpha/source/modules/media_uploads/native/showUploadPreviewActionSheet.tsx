// Module ID: 11303
// Function ID: 11304
// Name: showUploadPreviewActionSheet
// Dependencies: [5645, 11304, 2124, 2]
// Exports: default

// Module 11303 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11304, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
