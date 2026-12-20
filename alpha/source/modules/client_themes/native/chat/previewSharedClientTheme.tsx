// Module ID: 13269
// Function ID: 13270
// Name: previewSharedClientTheme
// Dependencies: [5736, 13270, 2127, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13269 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13270, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
