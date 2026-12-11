// Module ID: 12951
// Function ID: 12952
// Name: previewSharedClientTheme
// Dependencies: [5671, 12952, 2125, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12951 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12952, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
