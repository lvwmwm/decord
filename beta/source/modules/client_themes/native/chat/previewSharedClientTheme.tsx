// Module ID: 13008
// Function ID: 13009
// Name: previewSharedClientTheme
// Dependencies: [5315, 13009, 2121, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13008 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13009, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
