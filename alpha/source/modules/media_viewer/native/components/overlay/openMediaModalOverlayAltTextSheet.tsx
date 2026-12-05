// Module ID: 11728
// Function ID: 11729
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5645, 11729, 2124, 2]
// Exports: default

// Module 11728 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11729, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
