// Module ID: 13268
// Function ID: 13269
// Name: previewSharedClientTheme
// Dependencies: [5736, 13269, 2127, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13268 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13269, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
