// Module ID: 12248
// Function ID: 12249
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5736, 12249, 2127, 2]
// Exports: default

// Module 12248 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12249, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
