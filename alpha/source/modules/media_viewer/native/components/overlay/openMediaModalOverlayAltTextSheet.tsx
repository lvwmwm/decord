// Module ID: 12593
// Function ID: 12594
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5835, 12594, 2128, 2]
// Exports: default

// Module 12593 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12594, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
