// Module ID: 13643
// Function ID: 13644
// Name: previewSharedClientTheme
// Dependencies: [5835, 13644, 2128, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13643 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13644, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
