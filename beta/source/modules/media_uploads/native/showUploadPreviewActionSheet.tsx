// Module ID: 11145
// Function ID: 11146
// Name: showUploadPreviewActionSheet
// Dependencies: [5315, 11146, 2121, 2]
// Exports: default

// Module 11145 (showUploadPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11146, dependencyMap.paths), "UploadPreviewActionSheet", arg0);
};
