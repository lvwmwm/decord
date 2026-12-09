// Module ID: 12891
// Function ID: 12892
// Name: previewSharedClientTheme
// Dependencies: [5634, 12892, 2125, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12891 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12892, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
