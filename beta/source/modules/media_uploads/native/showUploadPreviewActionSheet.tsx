// Module ID: 11087
// Function ID: 11088
// Name: showUploadPreviewActionSheet
// Dependencies: [5258, 11088, 2121, 2]
// Exports: default

// Module 11087 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11088, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
