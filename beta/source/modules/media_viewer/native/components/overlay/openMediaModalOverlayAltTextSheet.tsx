// Module ID: 11818
// Function ID: 11819
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5617, 11819, 2124, 2]
// Exports: default

// Module 11818 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11819, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
