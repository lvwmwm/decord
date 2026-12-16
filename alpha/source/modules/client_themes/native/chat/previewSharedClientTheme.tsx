// Module ID: 13099
// Function ID: 13100
// Name: previewSharedClientTheme
// Dependencies: [5740, 13100, 2126, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13099 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13100, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
