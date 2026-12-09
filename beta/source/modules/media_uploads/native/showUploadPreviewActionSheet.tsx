// Module ID: 11390
// Function ID: 11391
// Name: showUploadPreviewActionSheet
// Dependencies: [5617, 11391, 2124, 2]
// Exports: default

// Module 11390 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11391, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
