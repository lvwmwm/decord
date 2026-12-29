// Module ID: 12448
// Function ID: 12449
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5835, 12449, 2128, 2]
// Exports: default

// Module 12448 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12449, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
