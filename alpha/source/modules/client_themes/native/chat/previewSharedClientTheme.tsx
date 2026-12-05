// Module ID: 12811
// Function ID: 12812
// Name: previewSharedClientTheme
// Dependencies: [5616, 12812, 2124, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12811 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12812, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
