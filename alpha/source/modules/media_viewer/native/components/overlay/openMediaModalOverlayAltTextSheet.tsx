// Module ID: 12372
// Function ID: 12373
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5834, 12373, 2128, 2]
// Exports: default

// Module 12372 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12373, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
