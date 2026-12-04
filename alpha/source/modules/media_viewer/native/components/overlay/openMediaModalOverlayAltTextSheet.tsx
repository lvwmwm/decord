// Module ID: 11727
// Function ID: 11728
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5645, 11728, 2124, 2]
// Exports: default

// Module 11727 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11728, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
