// Module ID: 12950
// Function ID: 12951
// Name: previewSharedClientTheme
// Dependencies: [5258, 12951, 2121, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12950 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12951, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
