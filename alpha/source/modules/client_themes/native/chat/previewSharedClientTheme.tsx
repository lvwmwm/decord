// Module ID: 13531
// Function ID: 13532
// Name: previewSharedClientTheme
// Dependencies: [5835, 13532, 2128, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13531 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13532, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
