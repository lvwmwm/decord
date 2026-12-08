// Module ID: 11827
// Function ID: 11828
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5620, 11828, 2124, 2]
// Exports: default

// Module 11827 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11828, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
