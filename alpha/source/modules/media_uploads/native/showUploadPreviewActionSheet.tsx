// Module ID: 11302
// Function ID: 11303
// Name: showUploadPreviewActionSheet
// Dependencies: [5645, 11303, 2124, 2]
// Exports: default

// Module 11302 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11303, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
