// Module ID: 13196
// Function ID: 13197
// Name: previewSharedClientTheme
// Dependencies: [5764, 13197, 2127, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13196 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13197, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
