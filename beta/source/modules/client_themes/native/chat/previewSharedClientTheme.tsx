// Module ID: 13431
// Function ID: 13432
// Name: previewSharedClientTheme
// Dependencies: [5832, 13432, 2128, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13431 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13432, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
