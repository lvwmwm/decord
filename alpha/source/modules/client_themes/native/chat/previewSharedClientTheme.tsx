// Module ID: 12758
// Function ID: 12759
// Name: previewSharedClientTheme
// Dependencies: [5645, 12759, 2124, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12758 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12759, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
