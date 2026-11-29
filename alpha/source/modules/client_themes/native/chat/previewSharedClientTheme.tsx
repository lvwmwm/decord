// Module ID: 12949
// Function ID: 12950
// Name: previewSharedClientTheme
// Dependencies: [5257, 12950, 2120, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12949 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2120 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5257 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12950, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
