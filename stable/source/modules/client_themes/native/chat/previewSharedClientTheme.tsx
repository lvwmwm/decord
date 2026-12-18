// Module ID: 12968
// Function ID: 12969
// Name: previewSharedClientTheme
// Dependencies: [5671, 12969, 2125, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12968 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12969, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
