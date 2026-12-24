// Module ID: 13441
// Function ID: 13442
// Name: previewSharedClientTheme
// Dependencies: [5834, 13442, 2128, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13441 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13442, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
