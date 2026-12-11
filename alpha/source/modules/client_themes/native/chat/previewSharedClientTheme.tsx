// Module ID: 12934
// Function ID: 12935
// Name: previewSharedClientTheme
// Dependencies: [5668, 12935, 2125, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12934 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12935, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
