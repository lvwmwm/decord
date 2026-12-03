// Module ID: 12691
// Function ID: 12692
// Name: previewSharedClientTheme
// Dependencies: [5581, 12692, 2123, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12691 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12692, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
