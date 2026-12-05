// Module ID: 11781
// Function ID: 11782
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5616, 11782, 2124, 2]
// Exports: default

// Module 11781 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11782, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
