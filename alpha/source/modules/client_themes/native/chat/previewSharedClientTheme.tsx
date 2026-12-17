// Module ID: 13166
// Function ID: 13167
// Name: previewSharedClientTheme
// Dependencies: [5755, 13167, 2127, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13166 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13167, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
