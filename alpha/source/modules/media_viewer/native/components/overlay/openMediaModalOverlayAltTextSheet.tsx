// Module ID: 12370
// Function ID: 12371
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5834, 12371, 2128, 2]
// Exports: default

// Module 12370 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12371, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
