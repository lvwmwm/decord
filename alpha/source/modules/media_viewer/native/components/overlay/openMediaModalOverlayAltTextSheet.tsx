// Module ID: 12466
// Function ID: 12467
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5835, 12467, 2128, 2]
// Exports: default

// Module 12466 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12467, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
