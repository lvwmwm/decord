// Module ID: 12865
// Function ID: 12866
// Name: previewSharedClientTheme
// Dependencies: [5620, 12866, 2124, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12865 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12866, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
