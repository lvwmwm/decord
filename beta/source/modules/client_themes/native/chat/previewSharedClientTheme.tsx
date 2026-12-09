// Module ID: 12857
// Function ID: 12858
// Name: previewSharedClientTheme
// Dependencies: [5619, 12858, 2124, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12857 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12858, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
