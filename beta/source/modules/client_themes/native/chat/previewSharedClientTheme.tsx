// Module ID: 12969
// Function ID: 12970
// Name: previewSharedClientTheme
// Dependencies: [5671, 12970, 2125, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12969 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12970, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
