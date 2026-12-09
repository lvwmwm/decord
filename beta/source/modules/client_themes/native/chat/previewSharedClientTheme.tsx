// Module ID: 12855
// Function ID: 12856
// Name: previewSharedClientTheme
// Dependencies: [5617, 12856, 2124, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12855 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12856, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
